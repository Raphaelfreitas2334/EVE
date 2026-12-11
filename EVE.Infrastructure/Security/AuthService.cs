
using EVE.Application.Abstractions.Security;
using EVE.Application.DTOs.Auth;
using EVE.Infrastructure.Persistence;
using EVE.Infrastructure.Persistence.Entities;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace EVE.Infrastructure.Security;

public sealed class AuthService : IAuthService
{
    private readonly EveDbContext _context;
    private readonly IPasswordHasher<User> _passwordHasher;
    private readonly IJwtTokenService _jwtTokenService;
    private readonly ITenantMembershipValidator _membershipValidator;

    private readonly LoginDatabaseContext _loginDatabaseContext;

    private const string ActiveStatus = "Active";
    private const int MaxFailedAccessAttempts = 5;
    private const int LockoutDurationMinutes = 15;

    public AuthService(
    EveDbContext context,
    IPasswordHasher<User> passwordHasher,
    IJwtTokenService jwtTokenService,
    ITenantMembershipValidator membershipValidator,
    LoginDatabaseContext loginDatabaseContext)
    {
        _context = context;
        _passwordHasher = passwordHasher;
        _jwtTokenService = jwtTokenService;
        _membershipValidator = membershipValidator;
        _loginDatabaseContext = loginDatabaseContext;
    }

    // =============================================
    // LOGIN - GLOBAL USER AUTHENTICATION
    // =============================================

    public async Task<LoginResponseDto> LoginAsync(
        LoginRequestDto request,
        CancellationToken cancellationToken = default)
    {
        ArgumentNullException.ThrowIfNull(request);

        if (string.IsNullOrWhiteSpace(request.Email) ||
            string.IsNullOrWhiteSpace(request.Password))
        {
            throw new UnauthorizedAccessException(
                "E-mail ou senha inválidos."
            );
        }

        var normalizedEmail = request.Email.Trim().ToUpperInvariant();

        var user = await _context.Users
            .SingleOrDefaultAsync(
                u => u.NormalizedLoginEmail == normalizedEmail,
                cancellationToken
            );

        if (user is null)
        {
            throw new UnauthorizedAccessException(
                "E-mail ou senha inválidos."
            );
        }

        if (!string.Equals(
            user.UserStatus,
            ActiveStatus,
            StringComparison.OrdinalIgnoreCase))
        {
            throw new UnauthorizedAccessException(
                "Conta indisponível."
            );
        }

        var now = DateTimeOffset.UtcNow;

        // Verifica bloqueio temporário.
        if (user.LockoutEnd.HasValue &&
            user.LockoutEnd.Value > now)
        {
            throw new UnauthorizedAccessException(
                "Conta temporariamente bloqueada. Tente novamente mais tarde."
            );
        }

        // Remove bloqueio expirado.
        if (user.LockoutEnd.HasValue &&
            user.LockoutEnd.Value <= now)
        {
            user.LockoutEnd = null;
            user.AccessFailedCount = 0;
        }

        // Conta sem senha cadastrada.
        if (string.IsNullOrWhiteSpace(user.PasswordHash))
        {
            await RegisterFailedAttemptAsync(
                user,
                cancellationToken
            );

            throw new UnauthorizedAccessException(
                "E-mail ou senha inválidos."
            );
        }

        // Verifica o hash da senha.
        var passwordResult = _passwordHasher.VerifyHashedPassword(
            user,
            user.PasswordHash,
            request.Password
        );

        if (passwordResult == PasswordVerificationResult.Failed)
        {
            await RegisterFailedAttemptAsync(
                user,
                cancellationToken
            );

            throw new UnauthorizedAccessException(
                "E-mail ou senha inválidos."
            );
        }

        // Senha validada.
        // Autoriza a descoberta das instituições deste usuário
        // durante esta requisição de login.
        _loginDatabaseContext.EnableCompanyDiscovery(user.UserId);

        // Atualiza o hash caso o algoritmo recomende.
        if (passwordResult ==
            PasswordVerificationResult.SuccessRehashNeeded)
        {
            user.PasswordHash = _passwordHasher.HashPassword(
                user,
                request.Password
            );
        }

        // Login realizado com sucesso.
        user.AccessFailedCount = 0;
        user.LockoutEnd = null;
        user.LastAccessAt = DateTime.UtcNow;
        user.UpdatedAt = DateTime.UtcNow;

        await _context.SaveChangesAsync(cancellationToken);

        // Recupera instituições disponíveis.
        var companies = await _context.UserCompanies
            .AsNoTracking()
            .Where(m =>
                m.UserId == user.UserId &&
                m.MembershipStatus == ActiveStatus &&
                m.CompanyPerson.Company.CompanyStatus == ActiveStatus
            )
            .OrderByDescending(m => m.IsDefaultCompany)
            .Select(m => new AvailableCompanyDto
            {
                MembershipId = m.MembershipId,
                CompanyId = m.CompanyId,

                CompanyName =
                    m.CompanyPerson.Company.TradeName != null &&
                    m.CompanyPerson.Company.TradeName != ""
                        ? m.CompanyPerson.Company.TradeName
                        : m.CompanyPerson.Company.LegalName,

                IsDefaultCompany = m.IsDefaultCompany
            })
            .ToListAsync(cancellationToken);

        // Gera token temporário de seleção.
        var selectionToken = _jwtTokenService
            .GenerateCompanySelectionToken(
                user.UserId,
                user.LoginEmail
            );

        return new LoginResponseDto
        {
            UserId = user.UserId,
            Email = user.LoginEmail,
            SelectionToken = selectionToken.Token,
            SelectionTokenExpiresAt = selectionToken.ExpiresAt,
            Companies = companies
        };
    }

    // =============================================
    // COMPANY SELECTION - TENANT VALIDATION
    // =============================================

    public async Task<JwtTokenResult> SelectCompanyAsync(
        long userId,
        CompanySelectionRequestDto request,
        CancellationToken cancellationToken = default)
    {
        ArgumentNullException.ThrowIfNull(request);

        if (userId <= 0 || request.MembershipId <= 0)
        {
            throw new UnauthorizedAccessException(
                "Usuário ou vínculo inválido."
            );
        }

        // Confere novamente se a conta continua ativa.
        var user = await _context.Users
            .AsNoTracking()
            .SingleOrDefaultAsync(
                u => u.UserId == userId &&
                     u.UserStatus == ActiveStatus,
                cancellationToken
            );

        if (user is null)
        {
            throw new UnauthorizedAccessException(
                "Usuário não encontrado ou inativo."
            );
        }

        // Recupera o vínculo e sua instituição.
        var membership = await _context.UserCompanies
            .AsNoTracking()
            .SingleOrDefaultAsync(
                m =>
                    m.MembershipId == request.MembershipId &&
                    m.UserId == userId &&
                    m.MembershipStatus == ActiveStatus &&
                    m.CompanyPerson.Company.CompanyStatus == ActiveStatus,
                cancellationToken
            );

        if (membership is null)
        {
            throw new UnauthorizedAccessException(
                "Vínculo não encontrado ou instituição indisponível."
            );
        }

        // Validação adicional do vínculo multiempresa.
        var hasMembership =
            await _membershipValidator.HasActiveMembershipAsync(
                userId,
                membership.CompanyId,
                membership.MembershipId,
                cancellationToken
            );

        if (!hasMembership)
        {
            throw new UnauthorizedAccessException(
                "Você não possui acesso ativo a esta instituição."
            );
        }

        // Recupera os papéis ativos daquele vínculo.
        var activeRoles = await _context.UserCompanyRoles
            .AsNoTracking()
            .Where(r =>
                r.MembershipId == membership.MembershipId &&
                r.CompanyId == membership.CompanyId &&
                r.UserCompany.UserId == userId &&
                r.Role.CompanyId == membership.CompanyId &&
                r.Role.IsActive
            )
            .Select(r => new
            {
                r.RoleId,
                r.Role.RoleCode
            })
            .Distinct()
            .ToListAsync(cancellationToken);

        if (activeRoles.Count == 0)
        {
            throw new UnauthorizedAccessException(
                "O usuário não possui um papel ativo nesta instituição."
            );
        }

        var roleIds = activeRoles
            .Select(r => r.RoleId)
            .Distinct()
            .ToArray();

        // Recupera as permissões ativas dos papéis.
        var permissionCodes = await _context.RolePermissions
            .AsNoTracking()
            .Where(rp =>
                rp.CompanyId == membership.CompanyId &&
                roleIds.Contains(rp.RoleId) &&
                rp.Role.CompanyId == membership.CompanyId &&
                rp.Role.IsActive &&
                rp.Permission.IsActive
            )
            .Select(rp => rp.Permission.PermissionCode)
            .Distinct()
            .ToListAsync(cancellationToken);

        var roleCodes = activeRoles
            .Select(r => r.RoleCode)
            .Distinct()
            .ToArray();

        // Gera o token definitivo da instituição.
        return _jwtTokenService.GenerateAccessToken(
            user.UserId,
            user.LoginEmail,
            membership.CompanyId,
            membership.MembershipId,
            roleCodes,
            permissionCodes
        );
    }

    // =============================================
    // LOGIN SECURITY - FAILED ATTEMPTS
    // =============================================

    private async Task RegisterFailedAttemptAsync(
        User user,
        CancellationToken cancellationToken)
    {
        user.AccessFailedCount++;

        user.UpdatedAt = DateTime.UtcNow;

        if (user.AccessFailedCount >= MaxFailedAccessAttempts)
        {
            user.LockoutEnd = DateTimeOffset.UtcNow.AddMinutes(
                LockoutDurationMinutes
            );

            user.AccessFailedCount = 0;
        }

        await _context.SaveChangesAsync(cancellationToken);
    }
}

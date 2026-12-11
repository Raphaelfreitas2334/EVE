
using System.Globalization;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using EVE.Application.Abstractions.Security;
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Tokens;

namespace EVE.Infrastructure.Security;

public sealed class JwtTokenService : IJwtTokenService
{
    private readonly string _issuer;
    private readonly string _audience;
    private readonly SigningCredentials _signingCredentials;

    private readonly int _selectionTokenMinutes;
    private readonly int _accessTokenMinutes;

    public JwtTokenService(IConfiguration configuration)
    {
        var jwtKey = configuration["Jwt:Key"];
        _issuer = configuration["Jwt:Issuer"]
            ?? throw new InvalidOperationException(
                "Jwt:Issuer não configurado."
            );

        _audience = configuration["Jwt:Audience"]
            ?? throw new InvalidOperationException(
                "Jwt:Audience não configurado."
            );

        if (string.IsNullOrWhiteSpace(jwtKey))
        {
            throw new InvalidOperationException(
                "Jwt:Key não configurado."
            );
        }

        // Mantém a mesma interpretação da chave utilizada
        // na configuração de autenticação do Program.cs.
        var keyBytes = Encoding.UTF8.GetBytes(jwtKey);

        if (keyBytes.Length < 32)
        {
            throw new InvalidOperationException(
                "A chave JWT deve possuir pelo menos 32 bytes."
            );
        }

        var securityKey = new SymmetricSecurityKey(keyBytes);

        _signingCredentials = new SigningCredentials(
            securityKey,
            SecurityAlgorithms.HmacSha256
        );

        _selectionTokenMinutes = GetTokenLifetime(
            configuration,
            "Jwt:SelectionTokenMinutes",
            5
        );

        _accessTokenMinutes = GetTokenLifetime(
            configuration,
            "Jwt:AccessTokenMinutes",
            15
        );
    }

    public JwtTokenResult GenerateCompanySelectionToken(
        long userId,
        string email)
    {
        if (userId <= 0)
            throw new ArgumentException("Usuário inválido.", nameof(userId));

        var claims = new List<Claim>
        {
            new(
                JwtRegisteredClaimNames.Sub,
                userId.ToString(CultureInfo.InvariantCulture)
            ),

            new(JwtRegisteredClaimNames.Email, email),

            new("token_type", "company_selection")
        };

        return GenerateToken(claims, _selectionTokenMinutes);
    }

    public JwtTokenResult GenerateAccessToken(
        long userId,
        string email,
        long companyId,
        long membershipId,
        IReadOnlyCollection<string> roleCodes,
        IReadOnlyCollection<string> permissionCodes)
    {
        if (userId <= 0)
            throw new ArgumentException("Usuário inválido.", nameof(userId));

        if (companyId <= 0)
            throw new ArgumentException("Instituição inválida.", nameof(companyId));

        if (membershipId <= 0)
            throw new ArgumentException("Vínculo inválido.", nameof(membershipId));

        ArgumentNullException.ThrowIfNull(roleCodes);
        ArgumentNullException.ThrowIfNull(permissionCodes);

        var claims = new List<Claim>
        {
            new(
                JwtRegisteredClaimNames.Sub,
                userId.ToString(CultureInfo.InvariantCulture)
            ),

            new(JwtRegisteredClaimNames.Email, email),

            new("token_type", "access"),

            new(
                "company_id",
                companyId.ToString(CultureInfo.InvariantCulture)
            ),

            new(
                "membership_id",
                membershipId.ToString(CultureInfo.InvariantCulture)
            )
        };

        foreach (var roleCode in roleCodes
            .Where(code => !string.IsNullOrWhiteSpace(code))
            .Distinct(StringComparer.OrdinalIgnoreCase))
        {
            claims.Add(new Claim(ClaimTypes.Role, roleCode));
        }

        foreach (var permissionCode in permissionCodes
            .Where(code => !string.IsNullOrWhiteSpace(code))
            .Distinct(StringComparer.OrdinalIgnoreCase))
        {
            claims.Add(new Claim("permission", permissionCode));
        }

        return GenerateToken(claims, _accessTokenMinutes);
    }

    private JwtTokenResult GenerateToken(
        IEnumerable<Claim> claims,
        int lifetimeMinutes)
    {
        var now = DateTimeOffset.UtcNow;
        var expiresAt = now.AddMinutes(lifetimeMinutes);

        var tokenClaims = claims.ToList();

        tokenClaims.Add(
            new Claim(
                JwtRegisteredClaimNames.Jti,
                Guid.NewGuid().ToString()
            )
        );

        var token = new JwtSecurityToken(
            issuer: _issuer,
            audience: _audience,
            claims: tokenClaims,
            notBefore: now.UtcDateTime,
            expires: expiresAt.UtcDateTime,
            signingCredentials: _signingCredentials
        );

        var tokenHandler = new JwtSecurityTokenHandler();

        var tokenString = tokenHandler.WriteToken(token);

        return new JwtTokenResult(
            tokenString,
            expiresAt
        );
    }

    private static int GetTokenLifetime(
        IConfiguration configuration,
        string settingName,
        int defaultValue)
    {
        var value = configuration[settingName];

        if (string.IsNullOrWhiteSpace(value))
            return defaultValue;

        if (!int.TryParse(value, out var minutes) || minutes <= 0)
        {
            throw new InvalidOperationException(
                $"A configuração '{settingName}' deve ser um número positivo."
            );
        }

        return minutes;
    }
}


using EVE.Application.Abstractions.Security;
using Microsoft.AspNetCore.Http;
using EVE.Infrastructure.Persistence;

namespace EVE.API.Security;

public sealed class TenantMembershipMiddleware : IMiddleware
{
    private readonly ICurrentTenant _currentTenant;
    private readonly ITenantMembershipValidator _membershipValidator;
    private readonly TenantValidationContext _tenantValidationContext;

    public TenantMembershipMiddleware(
    ICurrentTenant currentTenant,
    ITenantMembershipValidator membershipValidator,
    TenantValidationContext tenantValidationContext)
    {
        _currentTenant = currentTenant;
        _membershipValidator = membershipValidator;
        _tenantValidationContext = tenantValidationContext;
    }

    public async Task InvokeAsync(
        HttpContext context,
        RequestDelegate next)
    {
        // Não valida requisições sem autenticação.
        if (context.User.Identity?.IsAuthenticated != true)
        {
            await next(context);
            return;
        }

        // O token temporário é utilizado apenas
        // para selecionar uma instituição.
        var tokenType = context.User.FindFirst("token_type")?.Value;

        if (!string.Equals(
            tokenType,
            "access",
            StringComparison.Ordinal))
        {
            await next(context);
            return;
        }

        // Recupera o contexto da instituição.
        var userId = _currentTenant.UserId;
        var companyId = _currentTenant.CompanyId;
        var membershipId = _currentTenant.MembershipId;

        // Tokens definitivos precisam possuir as três claims.
        if (!userId.HasValue ||
            !companyId.HasValue ||
            !membershipId.HasValue)
        {
            context.Response.StatusCode =
                StatusCodes.Status401Unauthorized;

            await context.Response.WriteAsJsonAsync(new
            {
                message = "Contexto de autenticação inválido."
            });

            return;
        }

        // Revalida o vínculo diretamente no banco.
        var hasActiveMembership =
            await _membershipValidator.HasActiveMembershipAsync(
                userId.Value,
                companyId.Value,
                membershipId.Value,
                context.RequestAborted
            );

        if (!hasActiveMembership)
        {
            context.Response.StatusCode =
                StatusCodes.Status403Forbidden;

            await context.Response.WriteAsJsonAsync(new
            {
                message = "Seu acesso a esta instituição foi suspenso, revogado ou está indisponível."
            });

            return;
        }

        // Vínculo validado com sucesso.
        // Autoriza as consultas institucionais desta requisição.
        _tenantValidationContext.MarkValidated();

        await next(context);
    }
}

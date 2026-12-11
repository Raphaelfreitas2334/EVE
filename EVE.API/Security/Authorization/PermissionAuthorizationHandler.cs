
using System;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Authorization;

namespace EVE.API.Security.Authorization;

public sealed class PermissionAuthorizationHandler
    : AuthorizationHandler<PermissionRequirement>
{
    protected override Task HandleRequirementAsync(
        AuthorizationHandlerContext context,
        PermissionRequirement requirement)
    {
        // Verifica se o usuário está autenticado.
        if (context.User.Identity?.IsAuthenticated != true)
        {
            return Task.CompletedTask;
        }

        // Impede o uso do token temporário.
        if (!context.User.HasClaim("token_type", "access"))
        {
            return Task.CompletedTask;
        }

        // Verifica se a permissão está presente no JWT.
        var hasPermission = context.User.Claims.Any(claim =>
            claim.Type == "permission" &&
            string.Equals(
                claim.Value,
                requirement.PermissionCode,
                StringComparison.OrdinalIgnoreCase
            )
        );

        if (hasPermission)
        {
            context.Succeed(requirement);
        }

        return Task.CompletedTask;
    }
}

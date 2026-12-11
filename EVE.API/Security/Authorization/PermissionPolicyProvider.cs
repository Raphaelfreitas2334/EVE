
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
using Microsoft.Extensions.Options;

namespace EVE.API.Security.Authorization;

public sealed class PermissionPolicyProvider : IAuthorizationPolicyProvider
{
    public const string POLICY_PREFIX = "Permission:";

    private readonly DefaultAuthorizationPolicyProvider
        _fallbackPolicyProvider;

    public PermissionPolicyProvider(
        IOptions<AuthorizationOptions> options)
    {
        _fallbackPolicyProvider =
            new DefaultAuthorizationPolicyProvider(options);
    }

    public async Task<AuthorizationPolicy?> GetPolicyAsync(
        string policyName)
    {
        // Verifica se a política solicitada é uma política
        // dinâmica de permissão.
        if (policyName.StartsWith(
            POLICY_PREFIX,
            StringComparison.OrdinalIgnoreCase))
        {
            var permissionCode = policyName[
                POLICY_PREFIX.Length..];

            if (string.IsNullOrWhiteSpace(permissionCode))
            {
                return null;
            }

            return new AuthorizationPolicyBuilder(
                    JwtBearerDefaults.AuthenticationScheme
                )
                .RequireAuthenticatedUser()
                .RequireClaim("token_type", "access")
                .AddRequirements(
                    new PermissionRequirement(permissionCode)
                )
                .Build();
        }

        // Políticas convencionais continuam funcionando normalmente.
        return await _fallbackPolicyProvider.GetPolicyAsync(policyName);
    }

    public Task<AuthorizationPolicy> GetDefaultPolicyAsync()
    {
        return _fallbackPolicyProvider.GetDefaultPolicyAsync();
    }

    public Task<AuthorizationPolicy?> GetFallbackPolicyAsync()
    {
        return _fallbackPolicyProvider.GetFallbackPolicyAsync();
    }
}

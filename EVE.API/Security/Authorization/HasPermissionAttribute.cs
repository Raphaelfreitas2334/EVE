
using Microsoft.AspNetCore.Authorization;

namespace EVE.API.Security.Authorization;

[AttributeUsage(
    AttributeTargets.Class | AttributeTargets.Method,
    AllowMultiple = false,
    Inherited = true
)]
public sealed class HasPermissionAttribute : AuthorizeAttribute
{
    public HasPermissionAttribute(string permissionCode)
    {
        if (string.IsNullOrWhiteSpace(permissionCode))
        {
            throw new ArgumentException(
                "O código da permissão é obrigatório.",
                nameof(permissionCode)
            );
        }

        Policy = $"{PermissionPolicyProvider.POLICY_PREFIX}{permissionCode.Trim()}";
    }
}

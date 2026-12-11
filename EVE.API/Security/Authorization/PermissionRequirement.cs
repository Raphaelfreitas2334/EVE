
using Microsoft.AspNetCore.Authorization;

namespace EVE.API.Security.Authorization;

public sealed class PermissionRequirement : IAuthorizationRequirement
{
    public string PermissionCode { get; }

    public PermissionRequirement(string permissionCode)
    {
        if (string.IsNullOrWhiteSpace(permissionCode))
        {
            throw new ArgumentException(
                "O código da permissão é obrigatório.",
                nameof(permissionCode)
            );
        }

        PermissionCode = permissionCode;
    }
}

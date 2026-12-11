
using System.Globalization;
using System.Security.Claims;

using EVE.Application.Abstractions.Security;

namespace EVE.API.Security;

public sealed class HttpCurrentTenant : ICurrentTenant
{
    private readonly IHttpContextAccessor _httpContextAccessor;

    public HttpCurrentTenant(
        IHttpContextAccessor httpContextAccessor)
    {
        _httpContextAccessor = httpContextAccessor;
    }

    private ClaimsPrincipal? CurrentPrincipal =>
        _httpContextAccessor.HttpContext?.User;

    public bool IsAuthenticated =>
        CurrentPrincipal?.Identity?.IsAuthenticated == true;

    public long? UserId =>
        IsAuthenticated
            ? GetLongClaim(
                ClaimTypes.NameIdentifier,
                "sub",
                "user_id"
            )
            : null;

    public long? CompanyId =>
        IsAuthenticated
            ? GetLongClaim(
                "company_id",
                "companyId"
            )
            : null;

    public long? MembershipId =>
        IsAuthenticated
            ? GetLongClaim(
                "membership_id",
                "membershipId"
            )
            : null;

    private long? GetLongClaim(params string[] claimTypes)
    {
        var principal = CurrentPrincipal;

        if (principal is null)
            return null;

        foreach (var claimType in claimTypes)
        {
            var claim = principal.FindFirst(claimType);

            if (claim is null)
                continue;

            if (long.TryParse(
                claim.Value,
                NumberStyles.None,
                CultureInfo.InvariantCulture,
                out var value) && value > 0)
            {
                return value;
            }
        }

        return null;
    }
}

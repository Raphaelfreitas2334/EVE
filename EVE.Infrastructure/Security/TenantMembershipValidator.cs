using EVE.Application.Abstractions.Security;
using EVE.Infrastructure.Persistence;

using Microsoft.EntityFrameworkCore;

namespace EVE.Infrastructure.Security;

public sealed class TenantMembershipValidator : ITenantMembershipValidator
{
    private readonly EveDbContext _context;
    private readonly TenantValidationContext _tenantValidationContext;

    private const string ActiveStatus = "Active";

    public TenantMembershipValidator(
        EveDbContext context,
        TenantValidationContext tenantValidationContext)
    {
        _context = context;
        _tenantValidationContext = tenantValidationContext;
    }

    public async Task<bool> HasActiveMembershipAsync(
        long userId,
        long companyId,
        long membershipId,
        CancellationToken cancellationToken = default)
    {
        if (userId <= 0 || companyId <= 0 || membershipId <= 0)
            return false;

        _tenantValidationContext.BeginValidation(
            userId,
            companyId,
            membershipId
        );

        try
        {
            var hasAccess = await (
                from membership in _context.UserCompanies.AsNoTracking()

                join user in _context.Users.AsNoTracking()
                    on membership.UserId equals user.UserId

                join company in _context.Companies.AsNoTracking()
                    on membership.CompanyId equals company.CompanyId

                where membership.MembershipId == membershipId
                    && membership.UserId == userId
                    && membership.CompanyId == companyId
                    && membership.MembershipStatus == ActiveStatus
                    && user.UserStatus == ActiveStatus
                    && company.CompanyStatus == ActiveStatus

                select membership.MembershipId

            ).AnyAsync(cancellationToken);

            _tenantValidationContext.CompleteValidation(hasAccess);

            return hasAccess;
        }
        catch
        {
            _tenantValidationContext.CompleteValidation(false);
            throw;
        }
    }
}
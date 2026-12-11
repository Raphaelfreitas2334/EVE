
namespace EVE.Application.Abstractions.Security;

public interface ITenantMembershipValidator
{
    Task<bool> HasActiveMembershipAsync(
        long userId,
        long companyId,
        long membershipId,
        CancellationToken cancellationToken = default
    );
}

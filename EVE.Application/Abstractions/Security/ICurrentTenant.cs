
namespace EVE.Application.Abstractions.Security;

public interface ICurrentTenant
{
    bool IsAuthenticated { get; }

    long? UserId { get; }

    long? CompanyId { get; }

    long? MembershipId { get; }
}

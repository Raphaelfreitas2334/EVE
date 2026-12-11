namespace EVE.Infrastructure.Persistence;

public sealed class TenantValidationContext
{
    public long? UserId { get; private set; }

    public long? CompanyId { get; private set; }

    public long? MembershipId { get; private set; }

    public bool IsValidated { get; private set; }

    public bool IsValidationInProgress { get; private set; }

    public void BeginValidation(
        long userId,
        long companyId,
        long membershipId)
    {
        if (userId <= 0 || companyId <= 0 || membershipId <= 0)
            throw new ArgumentOutOfRangeException(
                nameof(userId),
                "Os identificadores do vínculo devem ser positivos."
            );

        UserId = userId;
        CompanyId = companyId;
        MembershipId = membershipId;

        IsValidated = false;
        IsValidationInProgress = true;
    }

    public void CompleteValidation(bool hasAccess)
    {
        IsValidated = hasAccess;
        IsValidationInProgress = false;
    }

    public void MarkValidated()
    {
        IsValidated = true;
        IsValidationInProgress = false;
    }
}
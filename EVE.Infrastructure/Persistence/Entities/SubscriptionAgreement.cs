using System;
using System.Collections.Generic;

namespace EVE.Infrastructure.Persistence.Entities;

public partial class SubscriptionAgreement
{
    public long SubscriptionAgreementId { get; set; }

    public long CompanyId { get; set; }

    public long SubscriptionId { get; set; }

    public long AcceptedByUserId { get; set; }

    public long AcceptedByMembershipId { get; set; }

    public string TermsVersion { get; set; } = null!;

    public string PrivacyVersion { get; set; } = null!;

    public DateTime AcceptedAt { get; set; }

    public string? IpAddress { get; set; }

    public string? UserAgent { get; set; }

    public virtual Subscription Subscription { get; set; } = null!;

    public virtual UserCompany UserCompany { get; set; } = null!;
}

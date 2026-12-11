using System;
using System.Collections.Generic;

namespace EVE.Infrastructure.Persistence.Entities;

public partial class CheckoutSession
{
    public long CheckoutSessionId { get; set; }

    public long CompanyId { get; set; }

    public long StartedByUserId { get; set; }

    public long StartedByMembershipId { get; set; }

    public long? SubscriptionId { get; set; }

    public string CheckoutStatus { get; set; } = null!;

    public byte CurrentStep { get; set; }

    public DateTime ExpiresAt { get; set; }

    public DateTime? CompletedAt { get; set; }

    public DateTime CreatedAt { get; set; }

    public virtual Company Company { get; set; } = null!;

    public virtual Subscription? Subscription { get; set; }

    public virtual UserCompany UserCompany { get; set; } = null!;
}

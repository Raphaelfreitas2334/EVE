using System;
using System.Collections.Generic;

namespace EVE.Infrastructure.Persistence.Entities;

public partial class SubscriptionAddOn
{
    public long SubscriptionAddOnId { get; set; }

    public long CompanyId { get; set; }

    public long SubscriptionId { get; set; }

    public long AddOnId { get; set; }

    public decimal Quantity { get; set; }

    public decimal UnitPriceSnapshot { get; set; }

    public bool IsActive { get; set; }

    public DateOnly StartedAt { get; set; }

    public DateOnly? EndedAt { get; set; }

    public virtual AddOn AddOn { get; set; } = null!;

    public virtual Subscription Subscription { get; set; } = null!;
}

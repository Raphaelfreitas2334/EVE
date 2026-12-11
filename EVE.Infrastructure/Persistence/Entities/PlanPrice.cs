using System;
using System.Collections.Generic;

namespace EVE.Infrastructure.Persistence.Entities;

public partial class PlanPrice
{
    public long PlanPriceId { get; set; }

    public long PlanId { get; set; }

    public byte BillingPeriodMonths { get; set; }

    public decimal PriceAmount { get; set; }

    public string CurrencyCode { get; set; } = null!;

    public decimal DiscountPercentage { get; set; }

    public DateOnly EffectiveFrom { get; set; }

    public DateOnly? EffectiveUntil { get; set; }

    public virtual Plan Plan { get; set; } = null!;

    public virtual ICollection<Subscription> Subscriptions { get; set; } = new List<Subscription>();
}

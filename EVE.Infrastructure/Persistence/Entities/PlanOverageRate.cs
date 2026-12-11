using System;
using System.Collections.Generic;

namespace EVE.Infrastructure.Persistence.Entities;

public partial class PlanOverageRate
{
    public long PlanOverageRateId { get; set; }

    public long PlanId { get; set; }

    public string MetricCode { get; set; } = null!;

    public decimal PricePerUnit { get; set; }

    public string BillingUnit { get; set; } = null!;

    public DateOnly EffectiveFrom { get; set; }

    public DateOnly? EffectiveUntil { get; set; }

    public virtual Plan Plan { get; set; } = null!;
}

using System;
using System.Collections.Generic;

namespace EVE.Infrastructure.Persistence.Entities;

public partial class SubscriptionUsage
{
    public long SubscriptionUsageId { get; set; }

    public long CompanyId { get; set; }

    public long SubscriptionId { get; set; }

    public string MetricCode { get; set; } = null!;

    public DateOnly PeriodStart { get; set; }

    public DateOnly PeriodEnd { get; set; }

    public decimal CurrentValue { get; set; }

    public decimal PeakValue { get; set; }

    public DateTime MeasuredAt { get; set; }

    public virtual Subscription Subscription { get; set; } = null!;
}

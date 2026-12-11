using System;
using System.Collections.Generic;

namespace EVE.Infrastructure.Persistence.Entities;

public partial class SubscriptionLimit
{
    public long SubscriptionId { get; set; }

    public long CompanyId { get; set; }

    public string MetricCode { get; set; } = null!;

    public decimal LimitValue { get; set; }

    public string UnitCode { get; set; } = null!;

    public bool IsOverridden { get; set; }

    public virtual Subscription Subscription { get; set; } = null!;
}

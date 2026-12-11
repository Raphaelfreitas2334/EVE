using System;
using System.Collections.Generic;

namespace EVE.Infrastructure.Persistence.Entities;

public partial class PlanLimit
{
    public long PlanLimitId { get; set; }

    public long PlanId { get; set; }

    public string MetricCode { get; set; } = null!;

    public decimal LimitValue { get; set; }

    public string UnitCode { get; set; } = null!;

    public virtual Plan Plan { get; set; } = null!;
}

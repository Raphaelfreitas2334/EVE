using System;
using System.Collections.Generic;

namespace EVE.Infrastructure.Persistence.Entities;

public partial class PlanFeature
{
    public long PlanId { get; set; }

    public long FeatureId { get; set; }

    public string AccessLevel { get; set; } = null!;

    public string? DisplayDescription { get; set; }

    public virtual Feature Feature { get; set; } = null!;

    public virtual Plan Plan { get; set; } = null!;
}

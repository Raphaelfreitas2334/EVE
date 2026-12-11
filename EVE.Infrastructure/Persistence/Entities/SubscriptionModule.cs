using System;
using System.Collections.Generic;

namespace EVE.Infrastructure.Persistence.Entities;

public partial class SubscriptionModule
{
    public long SubscriptionId { get; set; }

    public long CompanyId { get; set; }

    public long FeatureId { get; set; }

    public bool IsEnabled { get; set; }

    public decimal? PricePerActiveStudentSnapshot { get; set; }

    public virtual Feature Feature { get; set; } = null!;

    public virtual Subscription Subscription { get; set; } = null!;
}

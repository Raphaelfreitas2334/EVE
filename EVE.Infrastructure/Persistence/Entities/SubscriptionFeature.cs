using System;
using System.Collections.Generic;

namespace EVE.Infrastructure.Persistence.Entities;

public partial class SubscriptionFeature
{
    public long SubscriptionId { get; set; }

    public long CompanyId { get; set; }

    public long FeatureId { get; set; }

    public string AccessLevel { get; set; } = null!;

    public bool IsEnabled { get; set; }

    public virtual Feature Feature { get; set; } = null!;

    public virtual Subscription Subscription { get; set; } = null!;
}

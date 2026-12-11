using System;
using System.Collections.Generic;

namespace EVE.Infrastructure.Persistence.Entities;

public partial class Feature
{
    public long FeatureId { get; set; }

    public string FeatureCode { get; set; } = null!;

    public string FeatureName { get; set; } = null!;

    public string FeatureType { get; set; } = null!;

    public string? Description { get; set; }

    public bool IsActive { get; set; }

    public virtual ICollection<FlexModulePrice> FlexModulePrices { get; set; } = new List<FlexModulePrice>();

    public virtual ICollection<PlanFeature> PlanFeatures { get; set; } = new List<PlanFeature>();

    public virtual ICollection<SubscriptionFeature> SubscriptionFeatures { get; set; } = new List<SubscriptionFeature>();

    public virtual ICollection<SubscriptionModule> SubscriptionModules { get; set; } = new List<SubscriptionModule>();
}

using System;
using System.Collections.Generic;

namespace EVE.Infrastructure.Persistence.Entities;

public partial class Plan
{
    public long PlanId { get; set; }

    public string PlanCode { get; set; } = null!;

    public string PlanName { get; set; } = null!;

    public string? Description { get; set; }

    public bool IsCustomQuote { get; set; }

    public bool IsActive { get; set; }

    public short DisplayOrder { get; set; }

    public DateTime CreatedAt { get; set; }

    public virtual ICollection<AddOnPrice> AddOnPrices { get; set; } = new List<AddOnPrice>();

    public virtual ICollection<PlanFeature> PlanFeatures { get; set; } = new List<PlanFeature>();

    public virtual ICollection<PlanLimit> PlanLimits { get; set; } = new List<PlanLimit>();

    public virtual ICollection<PlanOverageRate> PlanOverageRates { get; set; } = new List<PlanOverageRate>();

    public virtual ICollection<PlanPrice> PlanPrices { get; set; } = new List<PlanPrice>();

    public virtual ICollection<Subscription> Subscriptions { get; set; } = new List<Subscription>();
}

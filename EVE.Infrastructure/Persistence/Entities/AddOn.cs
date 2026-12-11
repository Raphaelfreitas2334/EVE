using System;
using System.Collections.Generic;

namespace EVE.Infrastructure.Persistence.Entities;

public partial class AddOn
{
    public long AddOnId { get; set; }

    public string AddOnCode { get; set; } = null!;

    public string AddOnName { get; set; } = null!;

    public string? Description { get; set; }

    public string BillingUnit { get; set; } = null!;

    public bool IsActive { get; set; }

    public virtual ICollection<AddOnPrice> AddOnPrices { get; set; } = new List<AddOnPrice>();

    public virtual ICollection<SubscriptionAddOn> SubscriptionAddOns { get; set; } = new List<SubscriptionAddOn>();
}

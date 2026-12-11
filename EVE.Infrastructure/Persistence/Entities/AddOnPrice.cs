using System;
using System.Collections.Generic;

namespace EVE.Infrastructure.Persistence.Entities;

public partial class AddOnPrice
{
    public long AddOnPriceId { get; set; }

    public long AddOnId { get; set; }

    public long? PlanId { get; set; }

    public decimal PriceAmount { get; set; }

    public string CurrencyCode { get; set; } = null!;

    public DateOnly EffectiveFrom { get; set; }

    public DateOnly? EffectiveUntil { get; set; }

    public virtual AddOn AddOn { get; set; } = null!;

    public virtual Plan? Plan { get; set; }
}

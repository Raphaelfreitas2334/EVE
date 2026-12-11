using System;
using System.Collections.Generic;

namespace EVE.Infrastructure.Persistence.Entities;

public partial class FlexModulePrice
{
    public long FlexModulePriceId { get; set; }

    public long FeatureId { get; set; }

    public decimal PricePerActiveStudentMonthly { get; set; }

    public string CurrencyCode { get; set; } = null!;

    public DateOnly EffectiveFrom { get; set; }

    public DateOnly? EffectiveUntil { get; set; }

    public virtual Feature Feature { get; set; } = null!;
}

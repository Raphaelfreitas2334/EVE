using System;
using System.Collections.Generic;

namespace EVE.Infrastructure.Persistence.Entities;

public partial class SubscriptionPolicy
{
    public long SubscriptionId { get; set; }

    public long CompanyId { get; set; }

    public bool AutoChargeOverages { get; set; }

    public string OverageAction { get; set; } = null!;

    public bool AutoPurchaseStorage { get; set; }

    public long? StoragePackageId { get; set; }

    public decimal? StoragePriceSnapshot { get; set; }

    public DateTime UpdatedAt { get; set; }

    public virtual StoragePackage? StoragePackage { get; set; }

    public virtual Subscription Subscription { get; set; } = null!;
}

using System;
using System.Collections.Generic;

namespace EVE.Infrastructure.Persistence.Entities;

public partial class StoragePackage
{
    public long StoragePackageId { get; set; }

    public string PackageCode { get; set; } = null!;

    public int CapacityGb { get; set; }

    public decimal MonthlyPrice { get; set; }

    public bool IsActive { get; set; }

    public virtual ICollection<SubscriptionPolicy> SubscriptionPolicies { get; set; } = new List<SubscriptionPolicy>();
}

using System;
using System.Collections.Generic;

namespace EVE.Infrastructure.Persistence.Entities;

public partial class CompanyAddress
{
    public long CompanyId { get; set; }

    public long AddressId { get; set; }

    public string AddressType { get; set; } = null!;

    public bool IsPrimary { get; set; }

    public virtual Address Address { get; set; } = null!;

    public virtual Company Company { get; set; } = null!;
}

using System;
using System.Collections.Generic;

namespace EVE.Infrastructure.Persistence.Entities;

public partial class Address
{
    public long AddressId { get; set; }

    public string PostalCode { get; set; } = null!;

    public string Street { get; set; } = null!;

    public string Number { get; set; } = null!;

    public string? Complement { get; set; }

    public string Neighborhood { get; set; } = null!;

    public string City { get; set; } = null!;

    public string StateCode { get; set; } = null!;

    public string CountryCode { get; set; } = null!;

    public DateTime CreatedAt { get; set; }

    public virtual ICollection<CompanyAddress> CompanyAddresses { get; set; } = new List<CompanyAddress>();
}

using System;
using System.Collections.Generic;

namespace EVE.Infrastructure.Persistence.Entities;

public partial class Person
{
    public long PersonId { get; set; }

    public string FullName { get; set; } = null!;

    public string? Cpf { get; set; }

    public DateOnly? DateOfBirth { get; set; }

    public DateTime CreatedAt { get; set; }

    public DateTime? UpdatedAt { get; set; }

    public virtual ICollection<CompanyPerson> CompanyPeople { get; set; } = new List<CompanyPerson>();

    public virtual User? User { get; set; }
}

using System;
using System.Collections.Generic;

namespace EVE.Infrastructure.Persistence.Entities;

public partial class Student
{
    public long StudentId { get; set; }

    public long CompanyId { get; set; }

    public long PersonId { get; set; }

    public string StudentStatus { get; set; } = null!;

    public DateTime CreatedAt { get; set; }

    public virtual CompanyPerson CompanyPerson { get; set; } = null!;

    public virtual ICollection<Enrollment> Enrollments { get; set; } = new List<Enrollment>();
}

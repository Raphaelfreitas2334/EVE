using System;
using System.Collections.Generic;

namespace EVE.Infrastructure.Persistence.Entities;

public partial class AcademicPeriod
{
    public long AcademicPeriodId { get; set; }

    public long CompanyId { get; set; }

    public short AcademicYear { get; set; }

    public byte PeriodNumber { get; set; }

    public string PeriodName { get; set; } = null!;

    public DateOnly StartDate { get; set; }

    public DateOnly EndDate { get; set; }

    public bool IsActive { get; set; }

    public virtual ICollection<Assessment> Assessments { get; set; } = new List<Assessment>();

    public virtual Company Company { get; set; } = null!;
}

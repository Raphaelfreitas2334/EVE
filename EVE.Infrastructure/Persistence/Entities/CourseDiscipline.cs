using System;
using System.Collections.Generic;

namespace EVE.Infrastructure.Persistence.Entities;

public partial class CourseDiscipline
{
    public long CourseDisciplineId { get; set; }

    public long CompanyId { get; set; }

    public long CourseId { get; set; }

    public long DisciplineId { get; set; }

    public decimal WorkloadHours { get; set; }

    public bool IsMandatory { get; set; }

    public bool IsActive { get; set; }

    public virtual ICollection<ClassDiscipline> ClassDisciplines { get; set; } = new List<ClassDiscipline>();

    public virtual Course Course { get; set; } = null!;

    public virtual Discipline Discipline { get; set; } = null!;
}

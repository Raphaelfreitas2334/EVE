using System;
using System.Collections.Generic;

namespace EVE.Infrastructure.Persistence.Entities;

public partial class Discipline
{
    public long DisciplineId { get; set; }

    public long CompanyId { get; set; }

    public string DisciplineCode { get; set; } = null!;

    public string DisciplineName { get; set; } = null!;

    public string? Description { get; set; }

    public bool IsActive { get; set; }

    public DateTime CreatedAt { get; set; }

    public virtual Company Company { get; set; } = null!;

    public virtual ICollection<CourseDiscipline> CourseDisciplines { get; set; } = new List<CourseDiscipline>();
}

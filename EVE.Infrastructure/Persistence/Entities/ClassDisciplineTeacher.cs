using System;
using System.Collections.Generic;

namespace EVE.Infrastructure.Persistence.Entities;

public partial class ClassDisciplineTeacher
{
    public long ClassDisciplineTeacherId { get; set; }

    public long CompanyId { get; set; }

    public long ClassDisciplineId { get; set; }

    public long TeacherId { get; set; }

    public bool IsResponsible { get; set; }

    public DateOnly AssignedAt { get; set; }

    public DateOnly? EndDate { get; set; }

    public virtual ClassDiscipline ClassDiscipline { get; set; } = null!;

    public virtual Teacher Teacher { get; set; } = null!;
}

using System;
using System.Collections.Generic;

namespace EVE.Infrastructure.Persistence.Entities;

public partial class ClassTeacher
{
    public long ClassTeacherId { get; set; }

    public long CompanyId { get; set; }

    public long ClassId { get; set; }

    public long TeacherId { get; set; }

    public bool IsResponsible { get; set; }

    public DateOnly AssignedAt { get; set; }

    public DateOnly? EndDate { get; set; }

    public virtual Class Class { get; set; } = null!;

    public virtual Teacher Teacher { get; set; } = null!;
}

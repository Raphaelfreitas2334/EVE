using System;
using System.Collections.Generic;

namespace EVE.Infrastructure.Persistence.Entities;

public partial class TeacherProfessionalProfile
{
    public long TeacherProfileId { get; set; }

    public long CompanyId { get; set; }

    public long TeacherId { get; set; }

    public long? TeacherCategoryId { get; set; }

    public decimal? WeeklyWorkloadHours { get; set; }

    public string EmploymentStatus { get; set; } = null!;

    public string? Observations { get; set; }

    public DateTime CreatedAt { get; set; }

    public DateTime? UpdatedAt { get; set; }

    public virtual Teacher Teacher { get; set; } = null!;

    public virtual TeacherCategory? TeacherCategory { get; set; }
}

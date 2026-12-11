using System;
using System.Collections.Generic;

namespace EVE.Infrastructure.Persistence.Entities;

public partial class StudentGrade
{
    public long StudentGradeId { get; set; }

    public long CompanyId { get; set; }

    public long AssessmentId { get; set; }

    public long EnrollmentId { get; set; }

    public long ClassId { get; set; }

    public decimal? GradeValue { get; set; }

    public string GradeStatus { get; set; } = null!;

    public string? TeacherComments { get; set; }

    public DateTime? GradedAt { get; set; }

    public DateTime CreatedAt { get; set; }

    public DateTime? UpdatedAt { get; set; }

    public virtual Assessment Assessment { get; set; } = null!;

    public virtual Enrollment Enrollment { get; set; } = null!;
}

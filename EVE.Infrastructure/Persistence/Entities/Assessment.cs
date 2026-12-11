using System;
using System.Collections.Generic;

namespace EVE.Infrastructure.Persistence.Entities;

public partial class Assessment
{
    public long AssessmentId { get; set; }

    public long CompanyId { get; set; }

    public long ClassId { get; set; }

    public long ClassDisciplineId { get; set; }

    public short AcademicYear { get; set; }

    public long AcademicPeriodId { get; set; }

    public string AssessmentName { get; set; } = null!;

    public string AssessmentType { get; set; } = null!;

    public DateOnly AssessmentDate { get; set; }

    public decimal MaximumScore { get; set; }

    public decimal Weight { get; set; }

    public string? Description { get; set; }

    public string AssessmentStatus { get; set; } = null!;

    public long? CreatedByMembershipId { get; set; }

    public DateTime CreatedAt { get; set; }

    public DateTime? UpdatedAt { get; set; }

    public virtual AcademicPeriod AcademicPeriod { get; set; } = null!;

    public virtual Class Class { get; set; } = null!;

    public virtual ClassDiscipline ClassDiscipline { get; set; } = null!;

    public virtual ICollection<StudentGrade> StudentGrades { get; set; } = new List<StudentGrade>();

    public virtual UserCompany? UserCompany { get; set; }
}

using System;
using System.Collections.Generic;

namespace EVE.Infrastructure.Persistence.Entities;

public partial class ClassDiscipline
{
    public long ClassDisciplineId { get; set; }

    public long CompanyId { get; set; }

    public long CourseId { get; set; }

    public long ClassId { get; set; }

    public long CourseDisciplineId { get; set; }

    public string OfferingStatus { get; set; } = null!;

    public DateOnly? StartDate { get; set; }

    public DateOnly? EndDate { get; set; }

    public string? Observations { get; set; }

    public DateTime CreatedAt { get; set; }

    public virtual ICollection<Assessment> Assessments { get; set; } = new List<Assessment>();

    public virtual ICollection<AttendanceSession> AttendanceSessions { get; set; } = new List<AttendanceSession>();

    public virtual Class Class { get; set; } = null!;

    public virtual ICollection<ClassDisciplineTeacher> ClassDisciplineTeachers { get; set; }
     = new List<ClassDisciplineTeacher>();

    public virtual CourseDiscipline CourseDiscipline { get; set; } = null!;
}

using System;
using System.Collections.Generic;

namespace EVE.Infrastructure.Persistence.Entities;

public partial class Enrollment
{
    public long EnrollmentId { get; set; }

    public long CompanyId { get; set; }

    public long StudentId { get; set; }

    public long ClassId { get; set; }

    public string EnrollmentNumber { get; set; } = null!;

    public long? PreviousEnrollmentId { get; set; }

    public DateOnly EnrollmentDate { get; set; }

    public DateOnly? EndDate { get; set; }

    public string EnrollmentStatus { get; set; } = null!;

    public string? Observations { get; set; }

    public DateTime CreatedAt { get; set; }

    public virtual ICollection<AttendanceRecord> AttendanceRecords { get; set; } = new List<AttendanceRecord>();

    public virtual Class Class { get; set; } = null!;

    public virtual Enrollment? EnrollmentNavigation { get; set; }

    public virtual ICollection<Enrollment> InverseEnrollmentNavigation { get; set; } = new List<Enrollment>();

    public virtual Student Student { get; set; } = null!;

    public virtual ICollection<StudentGrade> StudentGrades { get; set; } = new List<StudentGrade>();
}

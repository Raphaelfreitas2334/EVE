using System;
using System.Collections.Generic;

namespace EVE.Infrastructure.Persistence.Entities;

public partial class Class
{
    public long ClassId { get; set; }

    public long CompanyId { get; set; }

    public long CourseId { get; set; }

    public short ClassShiftId { get; set; }

    public string ClassCode { get; set; } = null!;

    public short AcademicYear { get; set; }

    public short MaximumStudents { get; set; }

    public DateOnly? StartDate { get; set; }

    public DateOnly? EndDate { get; set; }

    public string ClassStatus { get; set; } = null!;

    public string? Observations { get; set; }

    public DateTime CreatedAt { get; set; }

    public virtual ICollection<Assessment> Assessments { get; set; } = new List<Assessment>();

    public virtual ICollection<ClassDiscipline> ClassDisciplines { get; set; } = new List<ClassDiscipline>();

    public virtual ClassShift ClassShift { get; set; } = null!;

    public virtual ICollection<ClassTeacher> ClassTeachers { get; set; }
     = new List<ClassTeacher>();

    public virtual Course Course { get; set; } = null!;

    public virtual ICollection<Enrollment> Enrollments { get; set; } = new List<Enrollment>();
}

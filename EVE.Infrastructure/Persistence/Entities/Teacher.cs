using System;
using System.Collections.Generic;

namespace EVE.Infrastructure.Persistence.Entities;

public partial class Teacher
{
    public long TeacherId { get; set; }

    public long CompanyId { get; set; }

    public long PersonId { get; set; }

    public DateTime CreatedAt { get; set; }

    public virtual ICollection<ClassDisciplineTeacher> ClassDisciplineTeachers { get; set; } = new List<ClassDisciplineTeacher>();

    public virtual ICollection<ClassTeacher> ClassTeachers { get; set; } = new List<ClassTeacher>();

    public virtual CompanyPerson CompanyPerson { get; set; } = null!;

    public virtual TeacherProfessionalProfile? TeacherProfessionalProfile { get; set; }
}

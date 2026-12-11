using System;
using System.Collections.Generic;

namespace EVE.Infrastructure.Persistence.Entities;

public partial class TeacherCategory
{
    public long TeacherCategoryId { get; set; }

    public long CompanyId { get; set; }

    public string CategoryCode { get; set; } = null!;

    public string CategoryName { get; set; } = null!;

    public bool IsActive { get; set; }

    public virtual Company Company { get; set; } = null!;

    public virtual ICollection<TeacherProfessionalProfile> TeacherProfessionalProfiles { get; set; } = new List<TeacherProfessionalProfile>();
}

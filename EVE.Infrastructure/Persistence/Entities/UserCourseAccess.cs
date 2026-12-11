using System;
using System.Collections.Generic;

namespace EVE.Infrastructure.Persistence.Entities;

public partial class UserCourseAccess
{
    public long CompanyId { get; set; }

    public long MembershipId { get; set; }

    public long CourseId { get; set; }

    public DateTime AssignedAt { get; set; }

    public virtual Course Course { get; set; } = null!;

    public virtual UserCompany UserCompany { get; set; } = null!;
}

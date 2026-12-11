using System;
using System.Collections.Generic;

namespace EVE.Infrastructure.Persistence.Entities;

public partial class UserCompanyRole
{
    public long CompanyId { get; set; }

    public long MembershipId { get; set; }

    public long RoleId { get; set; }

    public DateTime AssignedAt { get; set; }

    public virtual Role Role { get; set; } = null!;

    public virtual UserCompany UserCompany { get; set; } = null!;
}

using System;
using System.Collections.Generic;

namespace EVE.Infrastructure.Persistence.Entities;

public partial class UserCompany
{
    public long MembershipId { get; set; }

    public long UserId { get; set; }

    public long PersonId { get; set; }

    public long CompanyId { get; set; }

    public string MembershipStatus { get; set; } = null!;

    public string CourseAccessMode { get; set; } = null!;

    public bool IsDefaultCompany { get; set; }

    public DateTime? JoinedAt { get; set; }

    public DateTime CreatedAt { get; set; }

    public virtual ICollection<Aiconversation> Aiconversations { get; set; } = new List<Aiconversation>();

    public virtual ICollection<Assessment> Assessments { get; set; } = new List<Assessment>();

    public virtual ICollection<AttendanceSession> AttendanceSessions { get; set; } = new List<AttendanceSession>();

    public virtual ICollection<CheckoutSession> CheckoutSessions { get; set; } = new List<CheckoutSession>();

    public virtual CompanyPerson CompanyPerson { get; set; } = null!;

    public virtual ICollection<SubscriptionAgreement> SubscriptionAgreements { get; set; } = new List<SubscriptionAgreement>();

    public virtual User User { get; set; } = null!;

    public virtual ICollection<UserCompanyRole> UserCompanyRoles { get; set; } = new List<UserCompanyRole>();

    public virtual ICollection<UserCourseAccess> UserCourseAccesses { get; set; } = new List<UserCourseAccess>();
}

using System;
using System.Collections.Generic;

namespace EVE.Infrastructure.Persistence.Entities;

public partial class Company
{
    public long CompanyId { get; set; }

    public short InstitutionTypeId { get; set; }

    public string Cnpj { get; set; } = null!;

    public string LegalName { get; set; } = null!;

    public string? TradeName { get; set; }

    public string? ContactEmail { get; set; }

    public string? ContactPhone { get; set; }

    public string CompanyStatus { get; set; } = null!;

    public DateTime CreatedAt { get; set; }

    public DateTime? UpdatedAt { get; set; }

    public virtual ICollection<AcademicPeriod> AcademicPeriods { get; set; } = new List<AcademicPeriod>();

    public virtual ICollection<AuditLog> AuditLogs { get; set; } = new List<AuditLog>();

    public virtual ICollection<CheckoutSession> CheckoutSessions { get; set; } = new List<CheckoutSession>();

    public virtual ICollection<CompanyAddress> CompanyAddresses { get; set; }
     = new List<CompanyAddress>();

    public virtual ICollection<CompanyPerson> CompanyPeople { get; set; } = new List<CompanyPerson>();

    public virtual ICollection<Course> Courses { get; set; } = new List<Course>();

    public virtual ICollection<Discipline> Disciplines { get; set; } = new List<Discipline>();

    public virtual InstitutionType InstitutionType { get; set; } = null!;

    public virtual ICollection<Role> Roles { get; set; } = new List<Role>();

    public virtual ICollection<Subscription> Subscriptions { get; set; }
     = new List<Subscription>();

    public virtual ICollection<TeacherCategory> TeacherCategories { get; set; } = new List<TeacherCategory>();
}

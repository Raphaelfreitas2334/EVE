using System;
using System.Collections.Generic;
using EVE.Infrastructure.Persistence.Entities;
using Microsoft.EntityFrameworkCore;

namespace EVE.Infrastructure.Persistence;

public partial class EveDbContext : DbContext
{
    public EveDbContext(DbContextOptions<EveDbContext> options)
        : base(options)
    {
    }

    public virtual DbSet<AcademicPeriod> AcademicPeriods { get; set; }

    public virtual DbSet<AddOn> AddOns { get; set; }

    public virtual DbSet<AddOnPrice> AddOnPrices { get; set; }

    public virtual DbSet<Address> Addresses { get; set; }

    public virtual DbSet<Aiconversation> Aiconversations { get; set; }

    public virtual DbSet<AiconversationMessage> AiconversationMessages { get; set; }

    public virtual DbSet<Assessment> Assessments { get; set; }

    public virtual DbSet<AttendanceRecord> AttendanceRecords { get; set; }

    public virtual DbSet<AttendanceSession> AttendanceSessions { get; set; }

    public virtual DbSet<AuditLog> AuditLogs { get; set; }

    public virtual DbSet<CheckoutSession> CheckoutSessions { get; set; }

    public virtual DbSet<Class> Classes { get; set; }

    public virtual DbSet<ClassDiscipline> ClassDisciplines { get; set; }

    public virtual DbSet<ClassDisciplineTeacher> ClassDisciplineTeachers { get; set; }

    public virtual DbSet<ClassShift> ClassShifts { get; set; }

    public virtual DbSet<ClassTeacher> ClassTeachers { get; set; }

    public virtual DbSet<Company> Companies { get; set; }

    public virtual DbSet<CompanyAddress> CompanyAddresses { get; set; }

    public virtual DbSet<CompanyPerson> CompanyPeople { get; set; }

    public virtual DbSet<ContactRequest> ContactRequests { get; set; }

    public virtual DbSet<Course> Courses { get; set; }

    public virtual DbSet<CourseDiscipline> CourseDisciplines { get; set; }

    public virtual DbSet<Discipline> Disciplines { get; set; }

    public virtual DbSet<Enrollment> Enrollments { get; set; }

    public virtual DbSet<ExternalLogin> ExternalLogins { get; set; }

    public virtual DbSet<Feature> Features { get; set; }

    public virtual DbSet<FlexModulePrice> FlexModulePrices { get; set; }

    public virtual DbSet<InstitutionType> InstitutionTypes { get; set; }

    public virtual DbSet<Invoice> Invoices { get; set; }

    public virtual DbSet<LoginHistory> LoginHistories { get; set; }

    public virtual DbSet<PasswordResetToken> PasswordResetTokens { get; set; }

    public virtual DbSet<Payment> Payments { get; set; }

    public virtual DbSet<PaymentEvent> PaymentEvents { get; set; }

    public virtual DbSet<Permission> Permissions { get; set; }

    public virtual DbSet<Person> People { get; set; }

    public virtual DbSet<Plan> Plans { get; set; }

    public virtual DbSet<PlanFeature> PlanFeatures { get; set; }

    public virtual DbSet<PlanLimit> PlanLimits { get; set; }

    public virtual DbSet<PlanOverageRate> PlanOverageRates { get; set; }

    public virtual DbSet<PlanPrice> PlanPrices { get; set; }

    public virtual DbSet<RefreshToken> RefreshTokens { get; set; }

    public virtual DbSet<Role> Roles { get; set; }

    public virtual DbSet<RolePermission> RolePermissions { get; set; }

    public virtual DbSet<StoragePackage> StoragePackages { get; set; }

    public virtual DbSet<Student> Students { get; set; }

    public virtual DbSet<StudentGrade> StudentGrades { get; set; }

    public virtual DbSet<Subscription> Subscriptions { get; set; }

    public virtual DbSet<SubscriptionAddOn> SubscriptionAddOns { get; set; }

    public virtual DbSet<SubscriptionAgreement> SubscriptionAgreements { get; set; }

    public virtual DbSet<SubscriptionFeature> SubscriptionFeatures { get; set; }

    public virtual DbSet<SubscriptionLimit> SubscriptionLimits { get; set; }

    public virtual DbSet<SubscriptionModule> SubscriptionModules { get; set; }

    public virtual DbSet<SubscriptionPolicy> SubscriptionPolicies { get; set; }

    public virtual DbSet<SubscriptionUsage> SubscriptionUsages { get; set; }

    public virtual DbSet<Teacher> Teachers { get; set; }

    public virtual DbSet<TeacherCategory> TeacherCategories { get; set; }

    public virtual DbSet<TeacherProfessionalProfile> TeacherProfessionalProfiles { get; set; }

    public virtual DbSet<User> Users { get; set; }

    public virtual DbSet<UserCompany> UserCompanies { get; set; }

    public virtual DbSet<UserCompanyRole> UserCompanyRoles { get; set; }

    public virtual DbSet<UserCourseAccess> UserCourseAccesses { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<AcademicPeriod>(entity =>
        {
            entity.ToTable("AcademicPeriods", "academic");

            entity.HasIndex(e => new { e.CompanyId, e.AcademicPeriodId }, "UQ_AcademicPeriods_Company_Id").IsUnique();

            entity.HasIndex(e => new { e.CompanyId, e.AcademicYear, e.AcademicPeriodId }, "UQ_AcademicPeriods_Company_Year_Id").IsUnique();

            entity.HasIndex(e => new { e.CompanyId, e.AcademicYear, e.PeriodNumber }, "UQ_AcademicPeriods_Year_Number").IsUnique();

            entity.Property(e => e.IsActive).HasDefaultValue(true, "DF_AcademicPeriods_Active");
            entity.Property(e => e.PeriodName).HasMaxLength(50);

            entity.HasOne(d => d.Company).WithMany(p => p.AcademicPeriods)
                .HasForeignKey(d => d.CompanyId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_AcademicPeriods_Companies");
        });

        modelBuilder.Entity<AddOn>(entity =>
        {
            entity.ToTable("AddOns", "commercial");

            entity.HasIndex(e => e.AddOnCode, "UQ_AddOns_Code").IsUnique();

            entity.Property(e => e.AddOnCode)
                .HasMaxLength(60)
                .IsUnicode(false);
            entity.Property(e => e.AddOnName).HasMaxLength(120);
            entity.Property(e => e.BillingUnit)
                .HasMaxLength(30)
                .IsUnicode(false);
            entity.Property(e => e.Description).HasMaxLength(500);
            entity.Property(e => e.IsActive).HasDefaultValue(true, "DF_AddOns_Active");
        });

        modelBuilder.Entity<AddOnPrice>(entity =>
        {
            entity.ToTable("AddOnPrices", "commercial");

            entity.Property(e => e.CurrencyCode)
                .HasMaxLength(3)
                .IsUnicode(false)
                .IsFixedLength()
                .HasDefaultValue("BRL", "DF_AddOnPrices_Currency");
            entity.Property(e => e.PriceAmount).HasColumnType("decimal(12, 2)");

            entity.HasOne(d => d.AddOn).WithMany(p => p.AddOnPrices)
                .HasForeignKey(d => d.AddOnId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_AddOnPrices_AddOns");

            entity.HasOne(d => d.Plan).WithMany(p => p.AddOnPrices)
                .HasForeignKey(d => d.PlanId)
                .HasConstraintName("FK_AddOnPrices_Plans");
        });

        modelBuilder.Entity<Address>(entity =>
        {
            entity.ToTable("Addresses", "core");

            entity.Property(e => e.City).HasMaxLength(100);
            entity.Property(e => e.Complement).HasMaxLength(100);
            entity.Property(e => e.CountryCode)
                .HasMaxLength(2)
                .IsUnicode(false)
                .IsFixedLength()
                .HasDefaultValue("BR", "DF_Addresses_Country");
            entity.Property(e => e.CreatedAt)
                .HasPrecision(0)
                .HasDefaultValueSql("(sysutcdatetime())", "DF_Addresses_CreatedAt");
            entity.Property(e => e.Neighborhood).HasMaxLength(100);
            entity.Property(e => e.Number).HasMaxLength(20);
            entity.Property(e => e.PostalCode)
                .HasMaxLength(8)
                .IsUnicode(false);
            entity.Property(e => e.StateCode)
                .HasMaxLength(2)
                .IsUnicode(false)
                .IsFixedLength();
            entity.Property(e => e.Street).HasMaxLength(180);
        });

        modelBuilder.Entity<Aiconversation>(entity =>
        {
            entity.HasKey(e => e.ConversationId);

            entity.ToTable("AIConversations", "ai");

            entity.HasIndex(e => new { e.CompanyId, e.MembershipId, e.LastActivityAt }, "IX_AIConversations_Membership_Activity").IsDescending(false, false, true);

            entity.HasIndex(e => new { e.CompanyId, e.ConversationId }, "UQ_AIConversations_Company_Conversation").IsUnique();

            entity.Property(e => e.ConversationTitle).HasMaxLength(200);
            entity.Property(e => e.CreatedAt)
                .HasPrecision(0)
                .HasDefaultValueSql("(sysutcdatetime())", "DF_AIConversations_CreatedAt");
            entity.Property(e => e.LastActivityAt).HasPrecision(0);

            entity.HasOne(d => d.UserCompany).WithMany(p => p.Aiconversations)
                .HasPrincipalKey(p => new { p.CompanyId, p.MembershipId })
                .HasForeignKey(d => new { d.CompanyId, d.MembershipId })
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_AIConversations_Membership");
        });

        modelBuilder.Entity<AiconversationMessage>(entity =>
        {
            entity.HasKey(e => e.MessageId);

            entity.ToTable("AIConversationMessages", "ai");

            entity.HasIndex(e => new { e.CompanyId, e.ConversationId, e.CreatedAt }, "IX_AIConversationMessages_Conversation_Date");

            entity.Property(e => e.CreatedAt)
                .HasPrecision(0)
                .HasDefaultValueSql("(sysutcdatetime())", "DF_AIConversationMessages_CreatedAt");
            entity.Property(e => e.MessageRole)
                .HasMaxLength(20)
                .IsUnicode(false);
            entity.Property(e => e.ModelCode).HasMaxLength(80);

            entity.HasOne(d => d.Aiconversation).WithMany(p => p.AiconversationMessages)
                .HasPrincipalKey(p => new { p.CompanyId, p.ConversationId })
                .HasForeignKey(d => new { d.CompanyId, d.ConversationId })
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_AIConversationMessages_Conversation");
        });

        modelBuilder.Entity<Assessment>(entity =>
        {
            entity.ToTable("Assessments", "grades");

            entity.HasIndex(e => new { e.CompanyId, e.AssessmentId, e.ClassId }, "UQ_Assessments_Company_Id_Class").IsUnique();

            entity.Property(e => e.AssessmentName).HasMaxLength(150);
            entity.Property(e => e.AssessmentStatus)
                .HasMaxLength(20)
                .IsUnicode(false)
                .HasDefaultValue("Planned", "DF_Assessments_Status");
            entity.Property(e => e.AssessmentType)
                .HasMaxLength(30)
                .IsUnicode(false);
            entity.Property(e => e.CreatedAt)
                .HasPrecision(0)
                .HasDefaultValueSql("(sysutcdatetime())", "DF_Assessments_CreatedAt");
            entity.Property(e => e.Description).HasMaxLength(1000);
            entity.Property(e => e.MaximumScore)
                .HasDefaultValue(10.00m, "DF_Assessments_MaximumScore")
                .HasColumnType("decimal(6, 2)");
            entity.Property(e => e.UpdatedAt).HasPrecision(0);
            entity.Property(e => e.Weight)
                .HasDefaultValue(1.00m, "DF_Assessments_Weight")
                .HasColumnType("decimal(6, 2)");

            entity.HasOne(d => d.UserCompany).WithMany(p => p.Assessments)
                .HasPrincipalKey(p => new { p.CompanyId, p.MembershipId })
                .HasForeignKey(d => new { d.CompanyId, d.CreatedByMembershipId })
                .HasConstraintName("FK_Assessments_Membership");

            entity.HasOne(d => d.AcademicPeriod).WithMany(p => p.Assessments)
                .HasPrincipalKey(p => new { p.CompanyId, p.AcademicYear, p.AcademicPeriodId })
                .HasForeignKey(d => new { d.CompanyId, d.AcademicYear, d.AcademicPeriodId })
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Assessments_AcademicPeriods");

            entity.HasOne(d => d.ClassDiscipline).WithMany(p => p.Assessments)
                .HasPrincipalKey(p => new { p.CompanyId, p.ClassDisciplineId, p.ClassId })
                .HasForeignKey(d => new { d.CompanyId, d.ClassDisciplineId, d.ClassId })
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Assessments_ClassDisciplines");

            entity.HasOne(d => d.Class).WithMany(p => p.Assessments)
                .HasPrincipalKey(p => new { p.CompanyId, p.ClassId, p.AcademicYear })
                .HasForeignKey(d => new { d.CompanyId, d.ClassId, d.AcademicYear })
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Assessments_Classes");
        });

        modelBuilder.Entity<AttendanceRecord>(entity =>
        {
            entity.ToTable("AttendanceRecords", "attendance");

            entity.HasIndex(e => new { e.CompanyId, e.AttendanceSessionId, e.EnrollmentId }, "UQ_AttendanceRecords_Session_Enrollment").IsUnique();

            entity.Property(e => e.AttendanceStatus)
                .HasMaxLength(30)
                .IsUnicode(false);
            entity.Property(e => e.Justification).HasMaxLength(500);
            entity.Property(e => e.Notes).HasMaxLength(500);
            entity.Property(e => e.RecordedAt)
                .HasPrecision(0)
                .HasDefaultValueSql("(sysutcdatetime())", "DF_AttendanceRecords_RecordedAt");
            entity.Property(e => e.UpdatedAt).HasPrecision(0);

            entity.HasOne(d => d.AttendanceSession).WithMany(p => p.AttendanceRecords)
                .HasPrincipalKey(p => new { p.CompanyId, p.AttendanceSessionId, p.ClassId })
                .HasForeignKey(d => new { d.CompanyId, d.AttendanceSessionId, d.ClassId })
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_AttendanceRecords_Session");

            entity.HasOne(d => d.Enrollment).WithMany(p => p.AttendanceRecords)
                .HasPrincipalKey(p => new { p.CompanyId, p.EnrollmentId, p.ClassId })
                .HasForeignKey(d => new { d.CompanyId, d.EnrollmentId, d.ClassId })
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_AttendanceRecords_Enrollment");
        });

        modelBuilder.Entity<AttendanceSession>(entity =>
        {
            entity.ToTable("AttendanceSessions", "attendance");

            entity.HasIndex(e => new { e.CompanyId, e.AttendanceSessionId, e.ClassId }, "UQ_AttendanceSessions_Company_Id_Class").IsUnique();

            entity.Property(e => e.CreatedAt)
                .HasPrecision(0)
                .HasDefaultValueSql("(sysutcdatetime())", "DF_AttendanceSessions_CreatedAt");
            entity.Property(e => e.EndTime).HasPrecision(0);
            entity.Property(e => e.LessonTopic).HasMaxLength(200);
            entity.Property(e => e.Observations).HasMaxLength(1000);
            entity.Property(e => e.SessionStatus)
                .HasMaxLength(20)
                .IsUnicode(false)
                .HasDefaultValue("Scheduled", "DF_AttendanceSessions_Status");
            entity.Property(e => e.StartTime).HasPrecision(0);
            entity.Property(e => e.UpdatedAt).HasPrecision(0);

            entity.HasOne(d => d.UserCompany).WithMany(p => p.AttendanceSessions)
                .HasPrincipalKey(p => new { p.CompanyId, p.MembershipId })
                .HasForeignKey(d => new { d.CompanyId, d.CreatedByMembershipId })
                .HasConstraintName("FK_AttendanceSessions_Membership");

            entity.HasOne(d => d.ClassDiscipline).WithMany(p => p.AttendanceSessions)
                .HasPrincipalKey(p => new { p.CompanyId, p.ClassDisciplineId, p.ClassId })
                .HasForeignKey(d => new { d.CompanyId, d.ClassDisciplineId, d.ClassId })
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_AttendanceSessions_ClassDiscipline");
        });

        modelBuilder.Entity<AuditLog>(entity =>
        {
            entity.ToTable("AuditLogs", "audit");

            entity.HasIndex(e => new { e.CompanyId, e.OccurredAt }, "IX_AuditLogs_Company_Date").IsDescending(false, true);

            entity.HasIndex(e => new { e.UserId, e.OccurredAt }, "IX_AuditLogs_User_Date").IsDescending(false, true);

            entity.Property(e => e.ActionCode)
                .HasMaxLength(100)
                .IsUnicode(false);
            entity.Property(e => e.EntityId).HasMaxLength(100);
            entity.Property(e => e.EntityName).HasMaxLength(128);
            entity.Property(e => e.IpAddress)
                .HasMaxLength(45)
                .IsUnicode(false);
            entity.Property(e => e.OccurredAt)
                .HasPrecision(0)
                .HasDefaultValueSql("(sysutcdatetime())", "DF_AuditLogs_OccurredAt");

            entity.HasOne(d => d.Company).WithMany(p => p.AuditLogs)
                .HasForeignKey(d => d.CompanyId)
                .HasConstraintName("FK_AuditLogs_Companies");

            entity.HasOne(d => d.User).WithMany(p => p.AuditLogs)
                .HasForeignKey(d => d.UserId)
                .HasConstraintName("FK_AuditLogs_Users");
        });

        modelBuilder.Entity<CheckoutSession>(entity =>
        {
            entity.ToTable("CheckoutSessions", "billing");

            entity.Property(e => e.CheckoutStatus)
                .HasMaxLength(20)
                .IsUnicode(false)
                .HasDefaultValue("InProgress", "DF_CheckoutSessions_Status");
            entity.Property(e => e.CompletedAt).HasPrecision(0);
            entity.Property(e => e.CreatedAt)
                .HasPrecision(0)
                .HasDefaultValueSql("(sysutcdatetime())", "DF_CheckoutSessions_CreatedAt");
            entity.Property(e => e.CurrentStep).HasDefaultValue((byte)1, "DF_CheckoutSessions_Step");
            entity.Property(e => e.ExpiresAt).HasPrecision(0);

            entity.HasOne(d => d.Company).WithMany(p => p.CheckoutSessions)
                .HasForeignKey(d => d.CompanyId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_CheckoutSessions_Company");

            entity.HasOne(d => d.Subscription).WithMany(p => p.CheckoutSessions)
                .HasPrincipalKey(p => new { p.CompanyId, p.SubscriptionId })
                .HasForeignKey(d => new { d.CompanyId, d.SubscriptionId })
                .HasConstraintName("FK_CheckoutSessions_Subscription");

            entity.HasOne(d => d.UserCompany).WithMany(p => p.CheckoutSessions)
                .HasPrincipalKey(p => new { p.CompanyId, p.MembershipId, p.UserId })
                .HasForeignKey(d => new { d.CompanyId, d.StartedByMembershipId, d.StartedByUserId })
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_CheckoutSessions_Membership");
        });

        modelBuilder.Entity<Class>(entity =>
        {
            entity.ToTable("Classes", "academic");

            entity.HasIndex(e => new { e.CompanyId, e.ClassCode, e.AcademicYear }, "UQ_Classes_Code_Year").IsUnique();

            entity.HasIndex(e => new { e.CompanyId, e.ClassId }, "UQ_Classes_Company_Class").IsUnique();

            entity.HasIndex(e => new { e.CompanyId, e.ClassId, e.AcademicYear }, "UQ_Classes_Company_Class_Year").IsUnique();

            entity.HasIndex(e => new { e.CompanyId, e.CourseId, e.ClassId }, "UQ_Classes_Company_Course_Class").IsUnique();

            entity.Property(e => e.ClassCode).HasMaxLength(30);
            entity.Property(e => e.ClassStatus)
                .HasMaxLength(20)
                .IsUnicode(false)
                .HasDefaultValue("Planned", "DF_Classes_Status");
            entity.Property(e => e.CreatedAt)
                .HasPrecision(0)
                .HasDefaultValueSql("(sysutcdatetime())", "DF_Classes_CreatedAt");
            entity.Property(e => e.Observations).HasMaxLength(1000);

            entity.HasOne(d => d.ClassShift).WithMany(p => p.Classes)
                .HasForeignKey(d => d.ClassShiftId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Classes_Shifts");

            entity.HasOne(d => d.Course).WithMany(p => p.Classes)
                .HasPrincipalKey(p => new { p.CompanyId, p.CourseId })
                .HasForeignKey(d => new { d.CompanyId, d.CourseId })
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Classes_Courses");
        });

        modelBuilder.Entity<ClassDiscipline>(entity =>
        {
            entity.ToTable("ClassDisciplines", "academic");

            entity.HasIndex(e => new { e.CompanyId, e.ClassDisciplineId }, "UQ_ClassDisciplines_Company_Id").IsUnique();

            entity.HasIndex(e => new { e.CompanyId, e.ClassDisciplineId, e.ClassId }, "UQ_ClassDisciplines_Company_Id_Class").IsUnique();

            entity.HasIndex(e => new { e.CompanyId, e.ClassId, e.CourseDisciplineId }, "UQ_ClassDisciplines_Offering").IsUnique();

            entity.Property(e => e.CreatedAt)
                .HasPrecision(0)
                .HasDefaultValueSql("(sysutcdatetime())", "DF_ClassDisciplines_CreatedAt");
            entity.Property(e => e.Observations).HasMaxLength(1000);
            entity.Property(e => e.OfferingStatus)
                .HasMaxLength(20)
                .IsUnicode(false)
                .HasDefaultValue("Planned", "DF_ClassDisciplines_Status");

            entity.HasOne(d => d.Class).WithMany(p => p.ClassDisciplines)
                .HasPrincipalKey(p => new { p.CompanyId, p.CourseId, p.ClassId })
                .HasForeignKey(d => new { d.CompanyId, d.CourseId, d.ClassId })
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_ClassDisciplines_ClassCourse");

            entity.HasOne(d => d.CourseDiscipline).WithMany(p => p.ClassDisciplines)
                .HasPrincipalKey(p => new { p.CompanyId, p.CourseId, p.CourseDisciplineId })
                .HasForeignKey(d => new { d.CompanyId, d.CourseId, d.CourseDisciplineId })
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_ClassDisciplines_CourseDiscipline");
        });

        modelBuilder.Entity<ClassDisciplineTeacher>(entity =>
        {
            entity.ToTable("ClassDisciplineTeachers", "academic");

            entity.HasIndex(e => new { e.CompanyId, e.ClassDisciplineId, e.TeacherId }, "UX_ClassDisciplineTeachers_Active")
                .IsUnique()
                .HasFilter("([EndDate] IS NULL)");

            entity.HasIndex(e => new { e.CompanyId, e.ClassDisciplineId }, "UX_ClassDisciplineTeachers_Responsible")
                .IsUnique()
                .HasFilter("([IsResponsible]=(1) AND [EndDate] IS NULL)");

            entity.Property(e => e.AssignedAt).HasDefaultValueSql("(CONVERT([date],sysutcdatetime()))", "DF_ClassDisciplineTeachers_AssignedAt");

            entity.HasOne(d => d.ClassDiscipline)
                .WithMany(p => p.ClassDisciplineTeachers)
                .HasPrincipalKey(p => new { p.CompanyId, p.ClassDisciplineId })
                .HasForeignKey(d => new { d.CompanyId, d.ClassDisciplineId })
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_ClassDisciplineTeachers_Offering");

            entity.HasOne(d => d.Teacher).WithMany(p => p.ClassDisciplineTeachers)
                .HasPrincipalKey(p => new { p.CompanyId, p.TeacherId })
                .HasForeignKey(d => new { d.CompanyId, d.TeacherId })
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_ClassDisciplineTeachers_Teacher");
        });

        modelBuilder.Entity<ClassShift>(entity =>
        {
            entity.ToTable("ClassShifts", "academic");

            entity.HasIndex(e => e.ShiftCode, "UQ_ClassShifts_Code").IsUnique();

            entity.Property(e => e.EndTime).HasPrecision(0);
            entity.Property(e => e.IsActive).HasDefaultValue(true, "DF_ClassShifts_Active");
            entity.Property(e => e.ShiftCode)
                .HasMaxLength(20)
                .IsUnicode(false);
            entity.Property(e => e.ShiftName).HasMaxLength(50);
            entity.Property(e => e.StartTime).HasPrecision(0);
        });

        modelBuilder.Entity<ClassTeacher>(entity =>
        {
            entity.ToTable("ClassTeachers", "academic");

            entity.HasIndex(e => new { e.CompanyId, e.ClassTeacherId }, "UQ_ClassTeachers_Company_Assignment").IsUnique();

            entity.HasIndex(e => new { e.CompanyId, e.ClassId, e.TeacherId }, "UX_ClassTeachers_Active")
                .IsUnique()
                .HasFilter("([EndDate] IS NULL)");

            entity.HasIndex(e => new { e.CompanyId, e.ClassId }, "UX_ClassTeachers_Responsible")
                .IsUnique()
                .HasFilter("([IsResponsible]=(1) AND [EndDate] IS NULL)");

            entity.Property(e => e.AssignedAt).HasDefaultValueSql("(CONVERT([date],sysutcdatetime()))", "DF_ClassTeachers_AssignedAt");

            entity.HasOne(d => d.Class)
                .WithMany(p => p.ClassTeachers)
                .HasPrincipalKey(p => new { p.CompanyId, p.ClassId })
                .HasForeignKey(d => new { d.CompanyId, d.ClassId })
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_ClassTeachers_Classes");

            entity.HasOne(d => d.Teacher).WithMany(p => p.ClassTeachers)
                .HasPrincipalKey(p => new { p.CompanyId, p.TeacherId })
                .HasForeignKey(d => new { d.CompanyId, d.TeacherId })
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_ClassTeachers_Teachers");
        });

        modelBuilder.Entity<Company>(entity =>
        {
            entity.ToTable("Companies", "core");

            entity.HasIndex(e => e.Cnpj, "UQ_Companies_CNPJ").IsUnique();

            entity.HasIndex(e => new { e.CompanyId, e.InstitutionTypeId }, "UQ_Companies_Id_Type").IsUnique();

            entity.Property(e => e.Cnpj)
                .HasMaxLength(14)
                .IsUnicode(false)
                .HasColumnName("CNPJ");
            entity.Property(e => e.CompanyStatus)
                .HasMaxLength(30)
                .IsUnicode(false)
                .HasDefaultValue("PendingActivation", "DF_Companies_Status");
            entity.Property(e => e.ContactEmail).HasMaxLength(254);
            entity.Property(e => e.ContactPhone).HasMaxLength(20);
            entity.Property(e => e.CreatedAt)
                .HasPrecision(0)
                .HasDefaultValueSql("(sysutcdatetime())", "DF_Companies_CreatedAt");
            entity.Property(e => e.LegalName).HasMaxLength(180);
            entity.Property(e => e.TradeName).HasMaxLength(180);
            entity.Property(e => e.UpdatedAt).HasPrecision(0);

            entity.HasOne(d => d.InstitutionType).WithMany(p => p.Companies)
                .HasForeignKey(d => d.InstitutionTypeId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Companies_InstitutionTypes");
        });

        modelBuilder.Entity<CompanyAddress>(entity =>
        {
            entity.HasKey(e => new { e.CompanyId, e.AddressId });

            entity.ToTable("CompanyAddresses", "core");

            entity.HasIndex(e => e.CompanyId, "UX_CompanyAddresses_Primary")
                .IsUnique()
                .HasFilter("([IsPrimary]=(1))");

            entity.Property(e => e.AddressType)
                .HasMaxLength(30)
                .IsUnicode(false)
                .HasDefaultValue("Main", "DF_CompanyAddresses_Type");
            entity.Property(e => e.IsPrimary).HasDefaultValue(true, "DF_CompanyAddresses_Primary");

            entity.HasOne(d => d.Address).WithMany(p => p.CompanyAddresses)
                .HasForeignKey(d => d.AddressId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_CompanyAddresses_Addresses");

            entity.HasOne(d => d.Company)
                .WithMany(p => p.CompanyAddresses)
                .HasForeignKey(d => d.CompanyId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_CompanyAddresses_Companies");
        });

        modelBuilder.Entity<CompanyPerson>(entity =>
        {
            entity.HasKey(e => new { e.CompanyId, e.PersonId });

            entity.ToTable("CompanyPeople", "core");

            entity.Property(e => e.CreatedAt)
                .HasPrecision(0)
                .HasDefaultValueSql("(sysutcdatetime())", "DF_CompanyPeople_CreatedAt");
            entity.Property(e => e.InstitutionalEmail).HasMaxLength(254);
            entity.Property(e => e.Notes).HasMaxLength(500);
            entity.Property(e => e.Phone)
                .HasMaxLength(20)
                .IsUnicode(false);

            entity.HasOne(d => d.Company).WithMany(p => p.CompanyPeople)
                .HasForeignKey(d => d.CompanyId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_CompanyPeople_Companies");

            entity.HasOne(d => d.Person).WithMany(p => p.CompanyPeople)
                .HasForeignKey(d => d.PersonId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_CompanyPeople_People");
        });

        modelBuilder.Entity<ContactRequest>(entity =>
        {
            entity.ToTable("ContactRequests", "commercial");

            entity.HasIndex(e => new { e.RequestStatus, e.CreatedAt }, "IX_ContactRequests_Status_Date").IsDescending(false, true);

            entity.Property(e => e.CreatedAt)
                .HasPrecision(0)
                .HasDefaultValueSql("(sysutcdatetime())", "DF_ContactRequests_CreatedAt");
            entity.Property(e => e.Email).HasMaxLength(254);
            entity.Property(e => e.FullName).HasMaxLength(150);
            entity.Property(e => e.InstitutionName).HasMaxLength(180);
            entity.Property(e => e.ProcessedAt).HasPrecision(0);
            entity.Property(e => e.RequestStatus)
                .HasMaxLength(20)
                .IsUnicode(false)
                .HasDefaultValue("New", "DF_ContactRequests_Status");
            entity.Property(e => e.Subject).HasMaxLength(100);
            entity.Property(e => e.TeamNotificationError).HasMaxLength(1000);
            entity.Property(e => e.TeamNotificationStatus)
                .HasMaxLength(20)
                .IsUnicode(false)
                .HasDefaultValue("Pending", "DF_ContactRequests_Notification");
            entity.Property(e => e.TeamNotifiedAt).HasPrecision(0);
        });

        modelBuilder.Entity<Course>(entity =>
        {
            entity.ToTable("Courses", "academic");

            entity.HasIndex(e => new { e.CompanyId, e.CourseCode }, "UQ_Courses_Company_Code").IsUnique();

            entity.HasIndex(e => new { e.CompanyId, e.CourseId }, "UQ_Courses_Company_Course").IsUnique();

            entity.HasIndex(e => new { e.CompanyId, e.CourseName }, "UQ_Courses_Company_Name").IsUnique();

            entity.Property(e => e.CourseCode).HasMaxLength(30);
            entity.Property(e => e.CourseName).HasMaxLength(120);
            entity.Property(e => e.CreatedAt)
                .HasPrecision(0)
                .HasDefaultValueSql("(sysutcdatetime())", "DF_Courses_CreatedAt");
            entity.Property(e => e.Description).HasMaxLength(1000);
            entity.Property(e => e.IsActive).HasDefaultValue(true, "DF_Courses_Active");

            entity.HasOne(d => d.Company).WithMany(p => p.Courses)
                .HasForeignKey(d => d.CompanyId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Courses_Companies");
        });

        modelBuilder.Entity<CourseDiscipline>(entity =>
        {
            entity.ToTable("CourseDisciplines", "academic");

            entity.HasIndex(e => new { e.CompanyId, e.CourseId, e.CourseDisciplineId }, "UQ_CourseDisciplines_Company_Course_Id").IsUnique();

            entity.HasIndex(e => new { e.CompanyId, e.CourseId, e.DisciplineId }, "UQ_CourseDisciplines_Course_Discipline").IsUnique();

            entity.Property(e => e.IsActive).HasDefaultValue(true, "DF_CourseDisciplines_Active");
            entity.Property(e => e.IsMandatory).HasDefaultValue(true, "DF_CourseDisciplines_Mandatory");
            entity.Property(e => e.WorkloadHours).HasColumnType("decimal(7, 2)");

            entity.HasOne(d => d.Course).WithMany(p => p.CourseDisciplines)
                .HasPrincipalKey(p => new { p.CompanyId, p.CourseId })
                .HasForeignKey(d => new { d.CompanyId, d.CourseId })
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_CourseDisciplines_Courses");

            entity.HasOne(d => d.Discipline).WithMany(p => p.CourseDisciplines)
                .HasPrincipalKey(p => new { p.CompanyId, p.DisciplineId })
                .HasForeignKey(d => new { d.CompanyId, d.DisciplineId })
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_CourseDisciplines_Disciplines");
        });

        modelBuilder.Entity<Discipline>(entity =>
        {
            entity.ToTable("Disciplines", "academic");

            entity.HasIndex(e => new { e.CompanyId, e.DisciplineCode }, "UQ_Disciplines_Company_Code").IsUnique();

            entity.HasIndex(e => new { e.CompanyId, e.DisciplineId }, "UQ_Disciplines_Company_Discipline").IsUnique();

            entity.Property(e => e.CreatedAt)
                .HasPrecision(0)
                .HasDefaultValueSql("(sysutcdatetime())", "DF_Disciplines_CreatedAt");
            entity.Property(e => e.Description).HasMaxLength(1000);
            entity.Property(e => e.DisciplineCode).HasMaxLength(30);
            entity.Property(e => e.DisciplineName).HasMaxLength(150);
            entity.Property(e => e.IsActive).HasDefaultValue(true, "DF_Disciplines_Active");

            entity.HasOne(d => d.Company).WithMany(p => p.Disciplines)
                .HasForeignKey(d => d.CompanyId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Disciplines_Companies");
        });

        modelBuilder.Entity<Enrollment>(entity =>
        {
            entity.ToTable("Enrollments", "academic");

            entity.HasIndex(e => new { e.CompanyId, e.ClassId }, "IX_Enrollments_Class");

            entity.HasIndex(e => new { e.CompanyId, e.EnrollmentStatus }, "IX_Enrollments_Status");

            entity.HasIndex(e => new { e.CompanyId, e.StudentId }, "IX_Enrollments_Student");

            entity.HasIndex(e => new { e.CompanyId, e.EnrollmentId }, "UQ_Enrollments_Company_Enrollment").IsUnique();

            entity.HasIndex(e => new { e.CompanyId, e.EnrollmentId, e.ClassId }, "UQ_Enrollments_Company_Enrollment_Class").IsUnique();

            entity.HasIndex(e => new { e.CompanyId, e.StudentId, e.EnrollmentId }, "UQ_Enrollments_Company_Student_Enrollment").IsUnique();

            entity.HasIndex(e => e.EnrollmentNumber, "UQ_Enrollments_Global_Number").IsUnique();

            entity.Property(e => e.CreatedAt)
                .HasPrecision(0)
                .HasDefaultValueSql("(sysutcdatetime())", "DF_Enrollments_CreatedAt");
            entity.Property(e => e.EnrollmentDate).HasDefaultValueSql("(CONVERT([date],sysutcdatetime()))", "DF_Enrollments_Date");
            entity.Property(e => e.EnrollmentNumber).HasMaxLength(30);
            entity.Property(e => e.EnrollmentStatus)
                .HasMaxLength(20)
                .IsUnicode(false)
                .HasDefaultValue("Active", "DF_Enrollments_Status");
            entity.Property(e => e.Observations).HasMaxLength(1000);

            entity.HasOne(d => d.Class).WithMany(p => p.Enrollments)
                .HasPrincipalKey(p => new { p.CompanyId, p.ClassId })
                .HasForeignKey(d => new { d.CompanyId, d.ClassId })
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Enrollments_Classes");

            entity.HasOne(d => d.Student).WithMany(p => p.Enrollments)
                .HasPrincipalKey(p => new { p.CompanyId, p.StudentId })
                .HasForeignKey(d => new { d.CompanyId, d.StudentId })
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Enrollments_Students");

            entity.HasOne(d => d.EnrollmentNavigation).WithMany(p => p.InverseEnrollmentNavigation)
                .HasPrincipalKey(p => new { p.CompanyId, p.StudentId, p.EnrollmentId })
                .HasForeignKey(d => new { d.CompanyId, d.StudentId, d.PreviousEnrollmentId })
                .HasConstraintName("FK_Enrollments_Previous");
        });

        modelBuilder.Entity<ExternalLogin>(entity =>
        {
            entity.ToTable("ExternalLogins", "auth");

            entity.HasIndex(e => new { e.ProviderCode, e.ProviderUserKey }, "UQ_ExternalLogins_Provider").IsUnique();

            entity.HasIndex(e => new { e.UserId, e.ProviderCode }, "UQ_ExternalLogins_User_Provider").IsUnique();

            entity.Property(e => e.CreatedAt)
                .HasPrecision(0)
                .HasDefaultValueSql("(sysutcdatetime())", "DF_ExternalLogins_CreatedAt");
            entity.Property(e => e.ProviderCode)
                .HasMaxLength(30)
                .IsUnicode(false);
            entity.Property(e => e.ProviderEmail).HasMaxLength(254);
            entity.Property(e => e.ProviderUserKey).HasMaxLength(200);

            entity.HasOne(d => d.User).WithMany(p => p.ExternalLogins)
                .HasForeignKey(d => d.UserId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_ExternalLogins_Users");
        });

        modelBuilder.Entity<Feature>(entity =>
        {
            entity.ToTable("Features", "commercial");

            entity.HasIndex(e => e.FeatureCode, "UQ_Features_Code").IsUnique();

            entity.Property(e => e.Description).HasMaxLength(500);
            entity.Property(e => e.FeatureCode)
                .HasMaxLength(60)
                .IsUnicode(false);
            entity.Property(e => e.FeatureName).HasMaxLength(120);
            entity.Property(e => e.FeatureType)
                .HasMaxLength(30)
                .IsUnicode(false);
            entity.Property(e => e.IsActive).HasDefaultValue(true, "DF_Features_Active");
        });

        modelBuilder.Entity<FlexModulePrice>(entity =>
        {
            entity.ToTable("FlexModulePrices", "commercial");

            entity.HasIndex(e => new { e.FeatureId, e.EffectiveFrom }, "UX_FlexModulePrices_EffectiveVersion").IsUnique();

            entity.Property(e => e.CurrencyCode)
                .HasMaxLength(3)
                .IsUnicode(false)
                .IsFixedLength()
                .HasDefaultValue("BRL", "DF_FlexModulePrices_Currency");
            entity.Property(e => e.PricePerActiveStudentMonthly).HasColumnType("decimal(10, 4)");

            entity.HasOne(d => d.Feature).WithMany(p => p.FlexModulePrices)
                .HasForeignKey(d => d.FeatureId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_FlexModulePrices_Features");
        });

        modelBuilder.Entity<InstitutionType>(entity =>
        {
            entity.ToTable("InstitutionTypes", "core");

            entity.HasIndex(e => e.TypeCode, "UQ_InstitutionTypes_Code").IsUnique();

            entity.Property(e => e.IsActive).HasDefaultValue(true, "DF_InstitutionTypes_IsActive");
            entity.Property(e => e.TypeCode)
                .HasMaxLength(40)
                .IsUnicode(false);
            entity.Property(e => e.TypeName).HasMaxLength(100);
        });

        modelBuilder.Entity<Invoice>(entity =>
        {
            entity.ToTable("Invoices", "billing");

            entity.HasIndex(e => new { e.CompanyId, e.InvoiceId }, "UQ_Invoices_Company_Invoice").IsUnique();

            entity.HasIndex(e => new { e.CompanyId, e.InvoiceNumber }, "UQ_Invoices_Company_Number").IsUnique();

            entity.Property(e => e.CreatedAt)
                .HasPrecision(0)
                .HasDefaultValueSql("(sysutcdatetime())", "DF_Invoices_CreatedAt");
            entity.Property(e => e.CurrencyCode)
                .HasMaxLength(3)
                .IsUnicode(false)
                .IsFixedLength()
                .HasDefaultValue("BRL", "DF_Invoices_Currency");
            entity.Property(e => e.DiscountAmount).HasColumnType("decimal(12, 2)");
            entity.Property(e => e.ExternalInvoiceReference).HasMaxLength(120);
            entity.Property(e => e.InvoiceNumber).HasMaxLength(40);
            entity.Property(e => e.InvoiceStatus)
                .HasMaxLength(20)
                .IsUnicode(false)
                .HasDefaultValue("Open", "DF_Invoices_Status");
            entity.Property(e => e.SubtotalAmount).HasColumnType("decimal(12, 2)");
            entity.Property(e => e.TotalAmount).HasColumnType("decimal(12, 2)");

            entity.HasOne(d => d.Subscription).WithMany(p => p.Invoices)
                .HasPrincipalKey(p => new { p.CompanyId, p.SubscriptionId })
                .HasForeignKey(d => new { d.CompanyId, d.SubscriptionId })
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Invoices_Subscription");
        });

        modelBuilder.Entity<LoginHistory>(entity =>
        {
            entity.ToTable("LoginHistory", "auth");

            entity.Property(e => e.FailureReason)
                .HasMaxLength(60)
                .IsUnicode(false);
            entity.Property(e => e.IpAddress)
                .HasMaxLength(45)
                .IsUnicode(false);
            entity.Property(e => e.OccurredAt)
                .HasPrecision(0)
                .HasDefaultValueSql("(sysutcdatetime())", "DF_LoginHistory_OccurredAt");
            entity.Property(e => e.UserAgent).HasMaxLength(500);

            entity.HasOne(d => d.User).WithMany(p => p.LoginHistories)
                .HasForeignKey(d => d.UserId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_LoginHistory_Users");
        });

        modelBuilder.Entity<PasswordResetToken>(entity =>
        {
            entity.ToTable("PasswordResetTokens", "auth");

            entity.HasIndex(e => e.TokenHash, "UQ_PasswordResetTokens_Hash").IsUnique();

            entity.Property(e => e.CreatedAt)
                .HasPrecision(0)
                .HasDefaultValueSql("(sysutcdatetime())", "DF_PasswordResetTokens_CreatedAt");
            entity.Property(e => e.ExpiresAt).HasPrecision(0);
            entity.Property(e => e.TokenHash).HasMaxLength(64);
            entity.Property(e => e.UsedAt).HasPrecision(0);

            entity.HasOne(d => d.User).WithMany(p => p.PasswordResetTokens)
                .HasForeignKey(d => d.UserId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_PasswordResetTokens_Users");
        });

        modelBuilder.Entity<Payment>(entity =>
        {
            entity.ToTable("Payments", "billing");

            entity.HasIndex(e => new { e.PaymentProvider, e.ExternalPaymentReference }, "UX_Payments_ProviderReference")
                .IsUnique()
                .HasFilter("([ExternalPaymentReference] IS NOT NULL)");

            entity.Property(e => e.Amount).HasColumnType("decimal(12, 2)");
            entity.Property(e => e.CreatedAt)
                .HasPrecision(0)
                .HasDefaultValueSql("(sysutcdatetime())", "DF_Payments_CreatedAt");
            entity.Property(e => e.CurrencyCode)
                .HasMaxLength(3)
                .IsUnicode(false)
                .IsFixedLength()
                .HasDefaultValue("BRL", "DF_Payments_Currency");
            entity.Property(e => e.ExpiresAt).HasPrecision(0);
            entity.Property(e => e.ExternalPaymentReference).HasMaxLength(150);
            entity.Property(e => e.PaidAt).HasPrecision(0);
            entity.Property(e => e.PaymentMethod)
                .HasMaxLength(20)
                .IsUnicode(false);
            entity.Property(e => e.PaymentProvider)
                .HasMaxLength(40)
                .IsUnicode(false);
            entity.Property(e => e.PaymentStatus)
                .HasMaxLength(20)
                .IsUnicode(false)
                .HasDefaultValue("Pending", "DF_Payments_Status");

            entity.HasOne(d => d.Invoice).WithMany(p => p.Payments)
                .HasPrincipalKey(p => new { p.CompanyId, p.InvoiceId })
                .HasForeignKey(d => new { d.CompanyId, d.InvoiceId })
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Payments_Invoice");
        });

        modelBuilder.Entity<PaymentEvent>(entity =>
        {
            entity.ToTable("PaymentEvents", "billing");

            entity.HasIndex(e => e.ProviderEventId, "UQ_PaymentEvents_ProviderEvent").IsUnique();

            entity.Property(e => e.EventType).HasMaxLength(100);
            entity.Property(e => e.ProcessedAt).HasPrecision(0);
            entity.Property(e => e.ProcessingStatus)
                .HasMaxLength(20)
                .IsUnicode(false)
                .HasDefaultValue("Pending", "DF_PaymentEvents_Status");
            entity.Property(e => e.ProviderEventId).HasMaxLength(150);
            entity.Property(e => e.ReceivedAt)
                .HasPrecision(0)
                .HasDefaultValueSql("(sysutcdatetime())", "DF_PaymentEvents_ReceivedAt");

            entity.HasOne(d => d.Payment).WithMany(p => p.PaymentEvents)
                .HasForeignKey(d => d.PaymentId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_PaymentEvents_Payments");
        });

        modelBuilder.Entity<Permission>(entity =>
        {
            entity.ToTable("Permissions", "security");

            entity.HasIndex(e => e.PermissionCode, "UQ_Permissions_Code").IsUnique();

            entity.Property(e => e.Description).HasMaxLength(500);
            entity.Property(e => e.IsActive).HasDefaultValue(true, "DF_Permissions_Active");
            entity.Property(e => e.ModuleCode)
                .HasMaxLength(60)
                .IsUnicode(false);
            entity.Property(e => e.PermissionCode)
                .HasMaxLength(120)
                .IsUnicode(false);
            entity.Property(e => e.PermissionName).HasMaxLength(120);
        });

        modelBuilder.Entity<Person>(entity =>
        {
            entity.ToTable("People", "core");

            entity.HasIndex(e => e.PersonId, "UQ_People_Person").IsUnique();

            entity.HasIndex(e => e.Cpf, "UX_People_CPF")
                .IsUnique()
                .HasFilter("([CPF] IS NOT NULL)");

            entity.Property(e => e.Cpf)
                .HasMaxLength(11)
                .IsUnicode(false)
                .IsFixedLength()
                .HasColumnName("CPF");
            entity.Property(e => e.CreatedAt)
                .HasPrecision(0)
                .HasDefaultValueSql("(sysutcdatetime())", "DF_People_CreatedAt");
            entity.Property(e => e.FullName).HasMaxLength(150);
            entity.Property(e => e.UpdatedAt).HasPrecision(0);
        });

        modelBuilder.Entity<Plan>(entity =>
        {
            entity.HasKey(e => e.PlanId).HasName("PK_Commercial_Plans");

            entity.ToTable("Plans", "commercial");

            entity.HasIndex(e => e.PlanCode, "UQ_Commercial_Plans_Code").IsUnique();

            entity.Property(e => e.CreatedAt)
                .HasPrecision(0)
                .HasDefaultValueSql("(sysutcdatetime())", "DF_Plans_CreatedAt");
            entity.Property(e => e.Description).HasMaxLength(500);
            entity.Property(e => e.IsActive).HasDefaultValue(true, "DF_Plans_Active");
            entity.Property(e => e.PlanCode)
                .HasMaxLength(30)
                .IsUnicode(false);
            entity.Property(e => e.PlanName).HasMaxLength(80);
        });

        modelBuilder.Entity<PlanFeature>(entity =>
        {
            entity.HasKey(e => new { e.PlanId, e.FeatureId });

            entity.ToTable("PlanFeatures", "commercial");

            entity.Property(e => e.AccessLevel)
                .HasMaxLength(30)
                .IsUnicode(false);
            entity.Property(e => e.DisplayDescription).HasMaxLength(200);

            entity.HasOne(d => d.Feature).WithMany(p => p.PlanFeatures)
                .HasForeignKey(d => d.FeatureId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_PlanFeatures_Features");

            entity.HasOne(d => d.Plan).WithMany(p => p.PlanFeatures)
                .HasForeignKey(d => d.PlanId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_PlanFeatures_Plans");
        });

        modelBuilder.Entity<PlanLimit>(entity =>
        {
            entity.ToTable("PlanLimits", "commercial");

            entity.HasIndex(e => new { e.PlanId, e.MetricCode }, "UQ_PlanLimits_Plan_Metric").IsUnique();

            entity.Property(e => e.LimitValue).HasColumnType("decimal(18, 2)");
            entity.Property(e => e.MetricCode)
                .HasMaxLength(50)
                .IsUnicode(false);
            entity.Property(e => e.UnitCode)
                .HasMaxLength(30)
                .IsUnicode(false);

            entity.HasOne(d => d.Plan).WithMany(p => p.PlanLimits)
                .HasForeignKey(d => d.PlanId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_PlanLimits_Plans");
        });

        modelBuilder.Entity<PlanOverageRate>(entity =>
        {
            entity.ToTable("PlanOverageRates", "commercial");

            entity.HasIndex(e => new { e.PlanId, e.MetricCode, e.EffectiveFrom }, "UX_PlanOverageRates_EffectiveVersion").IsUnique();

            entity.Property(e => e.BillingUnit)
                .HasMaxLength(30)
                .IsUnicode(false);
            entity.Property(e => e.MetricCode)
                .HasMaxLength(50)
                .IsUnicode(false);
            entity.Property(e => e.PricePerUnit).HasColumnType("decimal(12, 4)");

            entity.HasOne(d => d.Plan).WithMany(p => p.PlanOverageRates)
                .HasForeignKey(d => d.PlanId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_PlanOverageRates_Plans");
        });

        modelBuilder.Entity<PlanPrice>(entity =>
        {
            entity.ToTable("PlanPrices", "commercial");

            entity.HasIndex(e => new { e.PlanId, e.PlanPriceId }, "UQ_PlanPrices_Plan_Price").IsUnique();

            entity.HasIndex(e => new { e.PlanId, e.BillingPeriodMonths, e.EffectiveFrom }, "UX_PlanPrices_EffectiveVersion").IsUnique();

            entity.Property(e => e.CurrencyCode)
                .HasMaxLength(3)
                .IsUnicode(false)
                .IsFixedLength()
                .HasDefaultValue("BRL", "DF_PlanPrices_Currency");
            entity.Property(e => e.DiscountPercentage).HasColumnType("decimal(5, 2)");
            entity.Property(e => e.PriceAmount).HasColumnType("decimal(12, 2)");

            entity.HasOne(d => d.Plan).WithMany(p => p.PlanPrices)
                .HasForeignKey(d => d.PlanId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_PlanPrices_Plans");
        });

        modelBuilder.Entity<RefreshToken>(entity =>
        {
            entity.ToTable("RefreshTokens", "auth");

            entity.HasIndex(e => e.TokenHash, "UQ_RefreshTokens_Hash").IsUnique();

            entity.Property(e => e.CreatedAt)
                .HasPrecision(0)
                .HasDefaultValueSql("(sysutcdatetime())", "DF_RefreshTokens_CreatedAt");
            entity.Property(e => e.CreatedByIp)
                .HasMaxLength(45)
                .IsUnicode(false);
            entity.Property(e => e.ExpiresAt).HasPrecision(0);
            entity.Property(e => e.RevokedAt).HasPrecision(0);
            entity.Property(e => e.TokenHash).HasMaxLength(64);

            entity.HasOne(d => d.ReplacedByToken).WithMany(p => p.InverseReplacedByToken)
                .HasForeignKey(d => d.ReplacedByTokenId)
                .HasConstraintName("FK_RefreshTokens_ReplacedBy");

            entity.HasOne(d => d.User).WithMany(p => p.RefreshTokens)
                .HasForeignKey(d => d.UserId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_RefreshTokens_Users");
        });

        modelBuilder.Entity<Role>(entity =>
        {
            entity.ToTable("Roles", "security");

            entity.HasIndex(e => new { e.CompanyId, e.RoleCode }, "UQ_Roles_Company_Code").IsUnique();

            entity.HasIndex(e => new { e.CompanyId, e.RoleId }, "UQ_Roles_Company_Role").IsUnique();

            entity.Property(e => e.CreatedAt)
                .HasPrecision(0)
                .HasDefaultValueSql("(sysutcdatetime())", "DF_Roles_CreatedAt");
            entity.Property(e => e.Description).HasMaxLength(500);
            entity.Property(e => e.IsActive).HasDefaultValue(true, "DF_Roles_Active");
            entity.Property(e => e.RoleCode)
                .HasMaxLength(50)
                .IsUnicode(false);
            entity.Property(e => e.RoleName).HasMaxLength(80);

            entity.HasOne(d => d.Company).WithMany(p => p.Roles)
                .HasForeignKey(d => d.CompanyId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Roles_Companies");
        });

        modelBuilder.Entity<RolePermission>(entity =>
        {
            entity.HasKey(e => new { e.CompanyId, e.RoleId, e.PermissionId });

            entity.ToTable("RolePermissions", "security");

            entity.Property(e => e.CreatedAt)
                .HasPrecision(0)
                .HasDefaultValueSql("(sysutcdatetime())", "DF_RolePermissions_CreatedAt");

            entity.HasOne(d => d.Permission).WithMany(p => p.RolePermissions)
                .HasForeignKey(d => d.PermissionId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_RolePermissions_Permissions");

            entity.HasOne(d => d.Role).WithMany(p => p.RolePermissions)
                .HasPrincipalKey(p => new { p.CompanyId, p.RoleId })
                .HasForeignKey(d => new { d.CompanyId, d.RoleId })
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_RolePermissions_Roles");
        });

        modelBuilder.Entity<StoragePackage>(entity =>
        {
            entity.ToTable("StoragePackages", "commercial");

            entity.HasIndex(e => e.PackageCode, "UQ_StoragePackages_Code").IsUnique();

            entity.Property(e => e.CapacityGb).HasColumnName("CapacityGB");
            entity.Property(e => e.IsActive).HasDefaultValue(true, "DF_StoragePackages_Active");
            entity.Property(e => e.MonthlyPrice).HasColumnType("decimal(12, 2)");
            entity.Property(e => e.PackageCode)
                .HasMaxLength(30)
                .IsUnicode(false);
        });

        modelBuilder.Entity<Student>(entity =>
        {
            entity.ToTable("Students", "academic");

            entity.HasIndex(e => new { e.CompanyId, e.PersonId }, "UQ_Students_Company_Person").IsUnique();

            entity.HasIndex(e => new { e.CompanyId, e.StudentId }, "UQ_Students_Company_Student").IsUnique();

            entity.Property(e => e.CreatedAt)
                .HasPrecision(0)
                .HasDefaultValueSql("(sysutcdatetime())", "DF_Students_CreatedAt");
            entity.Property(e => e.StudentStatus)
                .HasMaxLength(20)
                .IsUnicode(false)
                .HasDefaultValue("Active", "DF_Students_Status");

            entity.HasOne(d => d.CompanyPerson).WithOne(p => p.Student)
                .HasForeignKey<Student>(d => new { d.CompanyId, d.PersonId })
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Students_CompanyPeople");
        });

        modelBuilder.Entity<StudentGrade>(entity =>
        {
            entity.ToTable("StudentGrades", "grades");

            entity.HasIndex(e => new { e.CompanyId, e.AssessmentId, e.EnrollmentId }, "UQ_StudentGrades_Assessment_Enrollment").IsUnique();

            entity.Property(e => e.CreatedAt)
                .HasPrecision(0)
                .HasDefaultValueSql("(sysutcdatetime())", "DF_StudentGrades_CreatedAt");
            entity.Property(e => e.GradeStatus)
                .HasMaxLength(20)
                .IsUnicode(false)
                .HasDefaultValue("Pending", "DF_StudentGrades_Status");
            entity.Property(e => e.GradeValue).HasColumnType("decimal(6, 2)");
            entity.Property(e => e.GradedAt).HasPrecision(0);
            entity.Property(e => e.TeacherComments).HasMaxLength(1000);
            entity.Property(e => e.UpdatedAt).HasPrecision(0);

            entity.HasOne(d => d.Assessment).WithMany(p => p.StudentGrades)
                .HasPrincipalKey(p => new { p.CompanyId, p.AssessmentId, p.ClassId })
                .HasForeignKey(d => new { d.CompanyId, d.AssessmentId, d.ClassId })
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_StudentGrades_Assessments");

            entity.HasOne(d => d.Enrollment).WithMany(p => p.StudentGrades)
                .HasPrincipalKey(p => new { p.CompanyId, p.EnrollmentId, p.ClassId })
                .HasForeignKey(d => new { d.CompanyId, d.EnrollmentId, d.ClassId })
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_StudentGrades_Enrollments");
        });

        modelBuilder.Entity<Subscription>(entity =>
        {
            entity.ToTable("Subscriptions", "billing");

            entity.HasIndex(e => new { e.CompanyId, e.SubscriptionId }, "UQ_Subscriptions_Company_Subscription").IsUnique();

            entity.HasIndex(e => e.CompanyId, "UX_Subscriptions_OneCurrentPerCompany")
                .IsUnique()
                .HasFilter("([SubscriptionStatus] IN ('PendingPayment', 'Trialing', 'Active', 'PastDue'))");

            entity.Property(e => e.BasePriceAmount).HasColumnType("decimal(12, 2)");
            entity.Property(e => e.CancelledAt).HasPrecision(0);
            entity.Property(e => e.CreatedAt)
                .HasPrecision(0)
                .HasDefaultValueSql("(sysutcdatetime())", "DF_Subscriptions_CreatedAt");
            entity.Property(e => e.CurrencyCode)
                .HasMaxLength(3)
                .IsUnicode(false)
                .IsFixedLength()
                .HasDefaultValue("BRL", "DF_Subscriptions_Currency");
            entity.Property(e => e.PlanCodeSnapshot)
                .HasMaxLength(30)
                .IsUnicode(false);
            entity.Property(e => e.PlanNameSnapshot).HasMaxLength(80);
            entity.Property(e => e.StartedAt).HasPrecision(0);
            entity.Property(e => e.SubscriptionStatus)
                .HasMaxLength(25)
                .IsUnicode(false)
                .HasDefaultValue("PendingPayment", "DF_Subscriptions_Status");
            entity.Property(e => e.UpdatedAt).HasPrecision(0);

            entity.HasOne(d => d.Company)
                .WithMany(p => p.Subscriptions)
                .HasForeignKey(d => d.CompanyId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Subscriptions_Companies");

            entity.HasOne(d => d.Plan).WithMany(p => p.Subscriptions)
                .HasForeignKey(d => d.PlanId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Subscriptions_Plans");

            entity.HasOne(d => d.PlanPrice).WithMany(p => p.Subscriptions)
                .HasPrincipalKey(p => new { p.PlanId, p.PlanPriceId })
                .HasForeignKey(d => new { d.PlanId, d.PlanPriceId })
                .HasConstraintName("FK_Subscriptions_PlanPrices");
        });

        modelBuilder.Entity<SubscriptionAddOn>(entity =>
        {
            entity.ToTable("SubscriptionAddOns", "billing");

            entity.Property(e => e.IsActive).HasDefaultValue(true, "DF_SubscriptionAddOns_Active");
            entity.Property(e => e.Quantity)
                .HasDefaultValue(1m, "DF_SubscriptionAddOns_Quantity")
                .HasColumnType("decimal(12, 2)");
            entity.Property(e => e.UnitPriceSnapshot).HasColumnType("decimal(12, 2)");

            entity.HasOne(d => d.AddOn).WithMany(p => p.SubscriptionAddOns)
                .HasForeignKey(d => d.AddOnId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_SubscriptionAddOns_AddOn");

            entity.HasOne(d => d.Subscription).WithMany(p => p.SubscriptionAddOns)
                .HasPrincipalKey(p => new { p.CompanyId, p.SubscriptionId })
                .HasForeignKey(d => new { d.CompanyId, d.SubscriptionId })
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_SubscriptionAddOns_Subscription");
        });

        modelBuilder.Entity<SubscriptionAgreement>(entity =>
        {
            entity.ToTable("SubscriptionAgreements", "billing");

            entity.Property(e => e.AcceptedAt)
                .HasPrecision(0)
                .HasDefaultValueSql("(sysutcdatetime())", "DF_SubscriptionAgreements_AcceptedAt");
            entity.Property(e => e.IpAddress)
                .HasMaxLength(45)
                .IsUnicode(false);
            entity.Property(e => e.PrivacyVersion).HasMaxLength(40);
            entity.Property(e => e.TermsVersion).HasMaxLength(40);
            entity.Property(e => e.UserAgent).HasMaxLength(500);

            entity.HasOne(d => d.Subscription).WithMany(p => p.SubscriptionAgreements)
                .HasPrincipalKey(p => new { p.CompanyId, p.SubscriptionId })
                .HasForeignKey(d => new { d.CompanyId, d.SubscriptionId })
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_SubscriptionAgreements_Subscription");

            entity.HasOne(d => d.UserCompany).WithMany(p => p.SubscriptionAgreements)
                .HasPrincipalKey(p => new { p.CompanyId, p.MembershipId, p.UserId })
                .HasForeignKey(d => new { d.CompanyId, d.AcceptedByMembershipId, d.AcceptedByUserId })
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_SubscriptionAgreements_Membership");
        });

        modelBuilder.Entity<SubscriptionFeature>(entity =>
        {
            entity.HasKey(e => new { e.SubscriptionId, e.FeatureId });

            entity.ToTable("SubscriptionFeatures", "billing");

            entity.Property(e => e.AccessLevel)
                .HasMaxLength(30)
                .IsUnicode(false);

            entity.HasOne(d => d.Feature).WithMany(p => p.SubscriptionFeatures)
                .HasForeignKey(d => d.FeatureId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_SubscriptionFeatures_Feature");

            entity.HasOne(d => d.Subscription).WithMany(p => p.SubscriptionFeatures)
                .HasPrincipalKey(p => new { p.CompanyId, p.SubscriptionId })
                .HasForeignKey(d => new { d.CompanyId, d.SubscriptionId })
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_SubscriptionFeatures_Subscription");
        });

        modelBuilder.Entity<SubscriptionLimit>(entity =>
        {
            entity.HasKey(e => new { e.SubscriptionId, e.MetricCode });

            entity.ToTable("SubscriptionLimits", "billing");

            entity.Property(e => e.MetricCode)
                .HasMaxLength(50)
                .IsUnicode(false);
            entity.Property(e => e.LimitValue).HasColumnType("decimal(18, 2)");
            entity.Property(e => e.UnitCode)
                .HasMaxLength(30)
                .IsUnicode(false);

            entity.HasOne(d => d.Subscription).WithMany(p => p.SubscriptionLimits)
                .HasPrincipalKey(p => new { p.CompanyId, p.SubscriptionId })
                .HasForeignKey(d => new { d.CompanyId, d.SubscriptionId })
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_SubscriptionLimits_Subscription");
        });

        modelBuilder.Entity<SubscriptionModule>(entity =>
        {
            entity.HasKey(e => new { e.SubscriptionId, e.FeatureId });

            entity.ToTable("SubscriptionModules", "billing");

            entity.Property(e => e.PricePerActiveStudentSnapshot).HasColumnType("decimal(10, 4)");

            entity.HasOne(d => d.Feature).WithMany(p => p.SubscriptionModules)
                .HasForeignKey(d => d.FeatureId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_SubscriptionModules_Feature");

            entity.HasOne(d => d.Subscription).WithMany(p => p.SubscriptionModules)
                .HasPrincipalKey(p => new { p.CompanyId, p.SubscriptionId })
                .HasForeignKey(d => new { d.CompanyId, d.SubscriptionId })
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_SubscriptionModules_Subscription");
        });

        modelBuilder.Entity<SubscriptionPolicy>(entity =>
        {
            entity.HasKey(e => e.SubscriptionId);

            entity.ToTable("SubscriptionPolicies", "billing");

            entity.Property(e => e.SubscriptionId).ValueGeneratedNever();
            entity.Property(e => e.OverageAction)
                .HasMaxLength(30)
                .IsUnicode(false)
                .HasDefaultValue("BlockNewRegistrations", "DF_SubscriptionPolicies_Action");
            entity.Property(e => e.StoragePriceSnapshot).HasColumnType("decimal(12, 2)");
            entity.Property(e => e.UpdatedAt)
                .HasPrecision(0)
                .HasDefaultValueSql("(sysutcdatetime())", "DF_SubscriptionPolicies_UpdatedAt");

            entity.HasOne(d => d.StoragePackage).WithMany(p => p.SubscriptionPolicies)
                .HasForeignKey(d => d.StoragePackageId)
                .HasConstraintName("FK_SubscriptionPolicies_StoragePackage");

            entity.HasOne(d => d.Subscription).WithMany(p => p.SubscriptionPolicies)
                .HasPrincipalKey(p => new { p.CompanyId, p.SubscriptionId })
                .HasForeignKey(d => new { d.CompanyId, d.SubscriptionId })
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_SubscriptionPolicies_Subscription");
        });

        modelBuilder.Entity<SubscriptionUsage>(entity =>
        {
            entity.ToTable("SubscriptionUsage", "billing");

            entity.HasIndex(e => new { e.SubscriptionId, e.MetricCode, e.PeriodStart }, "UQ_SubscriptionUsage_Period").IsUnique();

            entity.Property(e => e.CurrentValue).HasColumnType("decimal(18, 2)");
            entity.Property(e => e.MeasuredAt)
                .HasPrecision(0)
                .HasDefaultValueSql("(sysutcdatetime())", "DF_SubscriptionUsage_MeasuredAt");
            entity.Property(e => e.MetricCode)
                .HasMaxLength(50)
                .IsUnicode(false);
            entity.Property(e => e.PeakValue).HasColumnType("decimal(18, 2)");

            entity.HasOne(d => d.Subscription).WithMany(p => p.SubscriptionUsages)
                .HasPrincipalKey(p => new { p.CompanyId, p.SubscriptionId })
                .HasForeignKey(d => new { d.CompanyId, d.SubscriptionId })
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_SubscriptionUsage_Subscription");
        });

        modelBuilder.Entity<Teacher>(entity =>
        {
            entity.ToTable("Teachers", "academic");

            entity.HasIndex(e => new { e.CompanyId, e.PersonId }, "UQ_Teachers_Company_Person").IsUnique();

            entity.HasIndex(e => new { e.CompanyId, e.TeacherId }, "UQ_Teachers_Company_Teacher").IsUnique();

            entity.Property(e => e.CreatedAt)
                .HasPrecision(0)
                .HasDefaultValueSql("(sysutcdatetime())", "DF_Teachers_CreatedAt");

            entity.HasOne(d => d.CompanyPerson).WithOne(p => p.Teacher)
                .HasForeignKey<Teacher>(d => new { d.CompanyId, d.PersonId })
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Teachers_CompanyPeople");
        });

        modelBuilder.Entity<TeacherCategory>(entity =>
        {
            entity.ToTable("TeacherCategories", "academic");

            entity.HasIndex(e => new { e.CompanyId, e.TeacherCategoryId }, "UQ_TeacherCategories_Company_Category").IsUnique();

            entity.HasIndex(e => new { e.CompanyId, e.CategoryCode }, "UQ_TeacherCategories_Company_Code").IsUnique();

            entity.Property(e => e.CategoryCode)
                .HasMaxLength(40)
                .IsUnicode(false);
            entity.Property(e => e.CategoryName).HasMaxLength(80);
            entity.Property(e => e.IsActive).HasDefaultValue(true, "DF_TeacherCategories_Active");

            entity.HasOne(d => d.Company).WithMany(p => p.TeacherCategories)
                .HasForeignKey(d => d.CompanyId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_TeacherCategories_Companies");
        });

        modelBuilder.Entity<TeacherProfessionalProfile>(entity =>
        {
            entity.HasKey(e => e.TeacherProfileId);

            entity.ToTable("TeacherProfessionalProfiles", "academic");

            entity.HasIndex(e => new { e.CompanyId, e.TeacherId }, "UQ_TeacherProfiles_Company_Teacher").IsUnique();

            entity.Property(e => e.CreatedAt)
                .HasPrecision(0)
                .HasDefaultValueSql("(sysutcdatetime())", "DF_TeacherProfiles_CreatedAt");
            entity.Property(e => e.EmploymentStatus)
                .HasMaxLength(20)
                .IsUnicode(false)
                .HasDefaultValue("Active", "DF_TeacherProfiles_Status");
            entity.Property(e => e.Observations).HasMaxLength(1000);
            entity.Property(e => e.UpdatedAt).HasPrecision(0);
            entity.Property(e => e.WeeklyWorkloadHours).HasColumnType("decimal(6, 2)");

            entity.HasOne(d => d.TeacherCategory).WithMany(p => p.TeacherProfessionalProfiles)
                .HasPrincipalKey(p => new { p.CompanyId, p.TeacherCategoryId })
                .HasForeignKey(d => new { d.CompanyId, d.TeacherCategoryId })
                .HasConstraintName("FK_TeacherProfiles_Categories");

            entity.HasOne(d => d.Teacher).WithOne(p => p.TeacherProfessionalProfile)
                .HasPrincipalKey<Teacher>(p => new { p.CompanyId, p.TeacherId })
                .HasForeignKey<TeacherProfessionalProfile>(d => new { d.CompanyId, d.TeacherId })
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_TeacherProfiles_Teachers");
        });

        modelBuilder.Entity<User>(entity =>
        {
            entity.ToTable("Users", "auth");

            entity.HasIndex(e => e.NormalizedLoginEmail, "UQ_Users_Email").IsUnique();

            entity.HasIndex(e => new { e.UserId, e.PersonId }, "UQ_Users_Id_Person").IsUnique();

            entity.HasIndex(e => e.PersonId, "UQ_Users_Person").IsUnique();

            entity.Property(e => e.CreatedAt)
                .HasPrecision(0)
                .HasDefaultValueSql("(sysutcdatetime())", "DF_Users_CreatedAt");
            entity.Property(e => e.LastAccessAt).HasPrecision(0);
            entity.Property(e => e.LockoutEnd).HasPrecision(0);
            entity.Property(e => e.LoginEmail).HasMaxLength(254);
            entity.Property(e => e.NormalizedLoginEmail).HasMaxLength(254);
            entity.Property(e => e.PasswordHash).HasMaxLength(500);
            entity.Property(e => e.SecurityStamp).HasDefaultValueSql("(newid())", "DF_Users_SecurityStamp");
            entity.Property(e => e.UpdatedAt).HasPrecision(0);
            entity.Property(e => e.UserStatus)
                .HasMaxLength(20)
                .IsUnicode(false)
                .HasDefaultValue("Active", "DF_Users_Status");

            entity.HasOne(d => d.Person).WithOne(p => p.User)
                .HasForeignKey<User>(d => d.PersonId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Users_People");
        });

        modelBuilder.Entity<UserCompany>(entity =>
        {
            entity.HasKey(e => e.MembershipId);

            entity.ToTable("UserCompanies", "auth");

            entity.HasIndex(e => new { e.CompanyId, e.MembershipId }, "UQ_UserCompanies_Company_Membership").IsUnique();

            entity.HasIndex(e => new { e.CompanyId, e.MembershipId, e.UserId }, "UQ_UserCompanies_Company_Membership_User").IsUnique();

            entity.HasIndex(e => new { e.UserId, e.CompanyId }, "UQ_UserCompanies_User_Company").IsUnique();

            entity.HasIndex(e => e.UserId, "UX_UserCompanies_Default")
                .IsUnique()
                .HasFilter("([IsDefaultCompany]=(1))");

            entity.Property(e => e.CourseAccessMode)
                .HasMaxLength(20)
                .IsUnicode(false)
                .HasDefaultValue("Selected", "DF_UserCompanies_CourseMode");
            entity.Property(e => e.CreatedAt)
                .HasPrecision(0)
                .HasDefaultValueSql("(sysutcdatetime())", "DF_UserCompanies_CreatedAt");
            entity.Property(e => e.JoinedAt).HasPrecision(0);
            entity.Property(e => e.MembershipStatus)
                .HasMaxLength(20)
                .IsUnicode(false)
                .HasDefaultValue("Pending", "DF_UserCompanies_Status");

            entity.HasOne(d => d.CompanyPerson).WithMany(p => p.UserCompanies)
                .HasForeignKey(d => new { d.CompanyId, d.PersonId })
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_UserCompanies_CompanyPeople");

            entity.HasOne(d => d.User).WithMany(p => p.UserCompanies)
                .HasPrincipalKey(p => new { p.UserId, p.PersonId })
                .HasForeignKey(d => new { d.UserId, d.PersonId })
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_UserCompanies_Users");
        });

        modelBuilder.Entity<UserCompanyRole>(entity =>
        {
            entity.HasKey(e => new { e.CompanyId, e.MembershipId, e.RoleId });

            entity.ToTable("UserCompanyRoles", "security");

            entity.Property(e => e.AssignedAt)
                .HasPrecision(0)
                .HasDefaultValueSql("(sysutcdatetime())", "DF_UserCompanyRoles_AssignedAt");

            entity.HasOne(d => d.UserCompany).WithMany(p => p.UserCompanyRoles)
                .HasPrincipalKey(p => new { p.CompanyId, p.MembershipId })
                .HasForeignKey(d => new { d.CompanyId, d.MembershipId })
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_UserCompanyRoles_Membership");

            entity.HasOne(d => d.Role).WithMany(p => p.UserCompanyRoles)
                .HasPrincipalKey(p => new { p.CompanyId, p.RoleId })
                .HasForeignKey(d => new { d.CompanyId, d.RoleId })
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_UserCompanyRoles_Role");
        });

        modelBuilder.Entity<UserCourseAccess>(entity =>
        {
            entity.HasKey(e => new { e.CompanyId, e.MembershipId, e.CourseId });

            entity.ToTable("UserCourseAccess", "security");

            entity.Property(e => e.AssignedAt)
                .HasPrecision(0)
                .HasDefaultValueSql("(sysutcdatetime())", "DF_UserCourseAccess_AssignedAt");

            entity.HasOne(d => d.Course).WithMany(p => p.UserCourseAccesses)
                .HasPrincipalKey(p => new { p.CompanyId, p.CourseId })
                .HasForeignKey(d => new { d.CompanyId, d.CourseId })
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_UserCourseAccess_Courses");

            entity.HasOne(d => d.UserCompany).WithMany(p => p.UserCourseAccesses)
                .HasPrincipalKey(p => new { p.CompanyId, p.MembershipId })
                .HasForeignKey(d => new { d.CompanyId, d.MembershipId })
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_UserCourseAccess_Membership");
        });

        OnModelCreatingPartial(modelBuilder);
    }

    partial void OnModelCreatingPartial(ModelBuilder modelBuilder);
}

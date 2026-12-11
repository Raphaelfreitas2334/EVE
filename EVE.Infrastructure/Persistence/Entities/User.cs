using System;
using System.Collections.Generic;

namespace EVE.Infrastructure.Persistence.Entities;

public partial class User
{
    public long UserId { get; set; }

    public long PersonId { get; set; }

    public string LoginEmail { get; set; } = null!;

    public string NormalizedLoginEmail { get; set; } = null!;

    public string? PasswordHash { get; set; }

    public string UserStatus { get; set; } = null!;

    public bool EmailConfirmed { get; set; }

    public DateTime? LastAccessAt { get; set; }

    public int AccessFailedCount { get; set; }

    public DateTimeOffset? LockoutEnd { get; set; }

    public Guid SecurityStamp { get; set; }

    public DateTime CreatedAt { get; set; }

    public DateTime? UpdatedAt { get; set; }

    public virtual ICollection<AuditLog> AuditLogs { get; set; } = new List<AuditLog>();

    public virtual ICollection<ExternalLogin> ExternalLogins { get; set; } = new List<ExternalLogin>();

    public virtual ICollection<LoginHistory> LoginHistories { get; set; } = new List<LoginHistory>();

    public virtual ICollection<PasswordResetToken> PasswordResetTokens { get; set; } = new List<PasswordResetToken>();

    public virtual Person Person { get; set; } = null!;

    public virtual ICollection<RefreshToken> RefreshTokens { get; set; } = new List<RefreshToken>();

    public virtual ICollection<UserCompany> UserCompanies { get; set; } = new List<UserCompany>();
}

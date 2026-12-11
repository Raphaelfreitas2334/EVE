using System;
using System.Collections.Generic;

namespace EVE.Infrastructure.Persistence.Entities;

public partial class AuditLog
{
    public long AuditLogId { get; set; }

    public long? CompanyId { get; set; }

    public long? UserId { get; set; }

    public string ActionCode { get; set; } = null!;

    public string EntityName { get; set; } = null!;

    public string? EntityId { get; set; }

    public string? OldValuesJson { get; set; }

    public string? NewValuesJson { get; set; }

    public string? IpAddress { get; set; }

    public DateTime OccurredAt { get; set; }

    public virtual Company? Company { get; set; }

    public virtual User? User { get; set; }
}

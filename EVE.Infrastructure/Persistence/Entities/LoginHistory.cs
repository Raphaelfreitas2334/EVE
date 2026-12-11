using System;
using System.Collections.Generic;

namespace EVE.Infrastructure.Persistence.Entities;

public partial class LoginHistory
{
    public long LoginHistoryId { get; set; }

    public long UserId { get; set; }

    public DateTime OccurredAt { get; set; }

    public bool WasSuccessful { get; set; }

    public string? IpAddress { get; set; }

    public string? UserAgent { get; set; }

    public string? FailureReason { get; set; }

    public virtual User User { get; set; } = null!;
}

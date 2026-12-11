using System;
using System.Collections.Generic;

namespace EVE.Infrastructure.Persistence.Entities;

public partial class ContactRequest
{
    public long ContactRequestId { get; set; }

    public string FullName { get; set; } = null!;

    public string Email { get; set; } = null!;

    public string? InstitutionName { get; set; }

    public string Subject { get; set; } = null!;

    public string Message { get; set; } = null!;

    public string RequestStatus { get; set; } = null!;

    public string TeamNotificationStatus { get; set; } = null!;

    public DateTime? TeamNotifiedAt { get; set; }

    public string? TeamNotificationError { get; set; }

    public DateTime CreatedAt { get; set; }

    public DateTime? ProcessedAt { get; set; }
}

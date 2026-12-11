using System;
using System.Collections.Generic;

namespace EVE.Infrastructure.Persistence.Entities;

public partial class PaymentEvent
{
    public long PaymentEventId { get; set; }

    public long PaymentId { get; set; }

    public string ProviderEventId { get; set; } = null!;

    public string EventType { get; set; } = null!;

    public string? PayloadJson { get; set; }

    public DateTime ReceivedAt { get; set; }

    public DateTime? ProcessedAt { get; set; }

    public string ProcessingStatus { get; set; } = null!;

    public virtual Payment Payment { get; set; } = null!;
}

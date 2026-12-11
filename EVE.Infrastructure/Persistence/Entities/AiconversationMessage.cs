using System;
using System.Collections.Generic;

namespace EVE.Infrastructure.Persistence.Entities;

public partial class AiconversationMessage
{
    public long MessageId { get; set; }

    public long CompanyId { get; set; }

    public long ConversationId { get; set; }

    public string MessageRole { get; set; } = null!;

    public string MessageContent { get; set; } = null!;

    public string? ModelCode { get; set; }

    public int? InputTokens { get; set; }

    public int? OutputTokens { get; set; }

    public DateTime CreatedAt { get; set; }

    public virtual Aiconversation Aiconversation { get; set; } = null!;
}

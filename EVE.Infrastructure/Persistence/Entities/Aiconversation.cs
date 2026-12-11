using System;
using System.Collections.Generic;

namespace EVE.Infrastructure.Persistence.Entities;

public partial class Aiconversation
{
    public long ConversationId { get; set; }

    public long CompanyId { get; set; }

    public long MembershipId { get; set; }

    public string? ConversationTitle { get; set; }

    public bool IsArchived { get; set; }

    public DateTime CreatedAt { get; set; }

    public DateTime? LastActivityAt { get; set; }

    public virtual ICollection<AiconversationMessage> AiconversationMessages { get; set; } = new List<AiconversationMessage>();

    public virtual UserCompany UserCompany { get; set; } = null!;
}

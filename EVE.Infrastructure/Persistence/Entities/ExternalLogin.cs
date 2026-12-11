using System;
using System.Collections.Generic;

namespace EVE.Infrastructure.Persistence.Entities;

public partial class ExternalLogin
{
    public long ExternalLoginId { get; set; }

    public long UserId { get; set; }

    public string ProviderCode { get; set; } = null!;

    public string ProviderUserKey { get; set; } = null!;

    public string? ProviderEmail { get; set; }

    public DateTime CreatedAt { get; set; }

    public virtual User User { get; set; } = null!;
}

using System;

namespace EVE.Infrastructure.Persistence;

public sealed class LoginDatabaseContext
{
    public long? UserId { get; private set; }

    public bool IsCompanyDiscovery { get; private set; }

    public void EnableCompanyDiscovery(long userId)
    {
        if (userId <= 0)
        {
            throw new ArgumentOutOfRangeException(nameof(userId));
        }

        UserId = userId;
        IsCompanyDiscovery = true;
    }
}
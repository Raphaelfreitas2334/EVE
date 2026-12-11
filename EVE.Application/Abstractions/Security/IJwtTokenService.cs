
namespace EVE.Application.Abstractions.Security;

public interface IJwtTokenService
{
    // Token temporário, utilizado somente para selecionar uma instituição.
    JwtTokenResult GenerateCompanySelectionToken(
        long userId,
        string email
    );

    // Token definitivo, associado à instituição selecionada.
    JwtTokenResult GenerateAccessToken(
        long userId,
        string email,
        long companyId,
        long membershipId,
        IReadOnlyCollection<string> roleCodes,
        IReadOnlyCollection<string> permissionCodes
    );
}

public sealed record JwtTokenResult(
    string Token,
    DateTimeOffset ExpiresAt
);


using EVE.Application.DTOs.Auth;

namespace EVE.Application.Abstractions.Security;

public interface IAuthService
{
    // Autentica o usuário e retorna suas instituições disponíveis.
    Task<LoginResponseDto> LoginAsync(
        LoginRequestDto request,
        CancellationToken cancellationToken = default
    );

    // Valida o vínculo selecionado e gera o token definitivo.
    Task<JwtTokenResult> SelectCompanyAsync(
        long userId,
        CompanySelectionRequestDto request,
        CancellationToken cancellationToken = default
    );
}

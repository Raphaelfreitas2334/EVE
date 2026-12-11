
namespace EVE.Application.DTOs.Auth;

public sealed class LoginResponseDto
{
    public long UserId { get; set; }

    public string Email { get; set; } = string.Empty;

    // Token temporário para selecionar uma instituição.
    // Não representa autorização completa para acessar os módulos.
    public string SelectionToken { get; set; } = string.Empty;

    public DateTimeOffset SelectionTokenExpiresAt { get; set; }

    public List<AvailableCompanyDto> Companies { get; set; } = new();
}

public sealed class AvailableCompanyDto
{
    public long MembershipId { get; set; }

    public long CompanyId { get; set; }

    public string CompanyName { get; set; } = string.Empty;

    public bool IsDefaultCompany { get; set; }
}


using System.ComponentModel.DataAnnotations;

namespace EVE.Application.DTOs.Auth;

public sealed class CompanySelectionRequestDto
{
    [Range(1, long.MaxValue, ErrorMessage = "Selecione uma instituição válida.")]
    public long MembershipId { get; set; }
}


using System.Globalization;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;

using EVE.Application.Abstractions.Security;
using EVE.Application.DTOs.Auth;

using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace EVE.API.Controllers;

[ApiController]
[Route("api/auth")]
public sealed class AuthController : ControllerBase
{
    private readonly IAuthService _authService;

    public AuthController(IAuthService authService)
    {
        _authService = authService;
    }

    // =============================================
    // LOGIN
    // POST: api/auth/login
    // =============================================

    [AllowAnonymous]
    [HttpPost("login")]
    public async Task<IActionResult> Login(
        [FromBody] LoginRequestDto request,
        CancellationToken cancellationToken)
    {
        try
        {
            var response = await _authService.LoginAsync(
                request,
                cancellationToken
            );

            return Ok(response);
        }
        catch (UnauthorizedAccessException ex)
        {
            return Unauthorized(new
            {
                message = ex.Message
            });
        }
    }

    // =============================================
    // COMPANY SELECTION
    // POST: api/auth/select-company
    // =============================================

    [Authorize(Policy = "CompanySelection")]
    [HttpPost("select-company")]
    public async Task<IActionResult> SelectCompany(
        [FromBody] CompanySelectionRequestDto request,
        CancellationToken cancellationToken)
    {
        // Recupera o usuário do token temporário.
        var userIdClaim =
            User.FindFirstValue(ClaimTypes.NameIdentifier)
            ?? User.FindFirstValue(JwtRegisteredClaimNames.Sub)
            ?? User.FindFirstValue("sub");

        if (!long.TryParse(
            userIdClaim,
            NumberStyles.None,
            CultureInfo.InvariantCulture,
            out var userId) || userId <= 0)
        {
            return Unauthorized(new
            {
                message = "Token de seleção inválido."
            });
        }

        try
        {
            var token = await _authService.SelectCompanyAsync(
                userId,
                request,
                cancellationToken
            );

            return Ok(new
            {
                accessToken = token.Token,
                tokenType = "Bearer",
                expiresAt = token.ExpiresAt
            });
        }
        catch (UnauthorizedAccessException ex)
        {
            return StatusCode(
                StatusCodes.Status403Forbidden,
                new
                {
                    message = ex.Message
                }
            );
        }
    }

    // =============================================
    // CURRENT SESSION
    // GET: api/auth/me
    // =============================================

    [Authorize(Policy = "AccessToken")]
    [HttpGet("me")]
    public IActionResult GetCurrentSession()
    {
        var userIdValue =
            User.FindFirstValue(ClaimTypes.NameIdentifier)
            ?? User.FindFirstValue(JwtRegisteredClaimNames.Sub)
            ?? User.FindFirstValue("sub");

        var companyIdValue = User.FindFirstValue("company_id");

        var membershipIdValue = User.FindFirstValue("membership_id");

        if (!long.TryParse(
                userIdValue,
                NumberStyles.None,
                CultureInfo.InvariantCulture,
                out var userId) ||
            !long.TryParse(
                companyIdValue,
                NumberStyles.None,
                CultureInfo.InvariantCulture,
                out var companyId) ||
            !long.TryParse(
                membershipIdValue,
                NumberStyles.None,
                CultureInfo.InvariantCulture,
                out var membershipId))
        {
            return Unauthorized(new
            {
                message = "Claims do token inválidas."
            });
        }

        var roles = User.FindAll(ClaimTypes.Role)
            .Select(c => c.Value)
            .Distinct()
            .ToArray();

        var permissions = User.FindAll("permission")
            .Select(c => c.Value)
            .Distinct()
            .ToArray();

        return Ok(new
        {
            userId,
            companyId,
            membershipId,
            roles,
            permissions
        });
    }
}


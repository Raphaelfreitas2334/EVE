using EVE.Infrastructure.Persistence;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;

namespace EVE.API.Controllers;

[ApiController]
[Route("api/health")]
public class HealthController : ControllerBase
{
    private readonly EveDbContext _context;
    private readonly ILogger<HealthController> _logger;

    public HealthController(
        EveDbContext context,
        ILogger<HealthController> logger)
    {
        _context = context;
        _logger = logger;
    }

    [HttpGet("database")]
    public async Task<IActionResult> CheckDatabase(
        CancellationToken cancellationToken)
    {
        try
        {
            var connected = await _context.Database
                .CanConnectAsync(cancellationToken);

            if (!connected)
            {
                return StatusCode(503, new
                {
                    status = "error",
                    database = "unavailable"
                });
            }

            return Ok(new
            {
                status = "ok",
                database = "connected"
            });
        }
        catch (Exception exception)
        {
            _logger.LogError(
                exception,
                "Erro ao verificar a conexão com o banco de dados."
            );

            return StatusCode(503, new
            {
                status = "error",
                database = "unavailable"
            });
        }
    }
}
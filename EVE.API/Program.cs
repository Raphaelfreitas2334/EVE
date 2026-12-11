
using System.Security.Claims;
using System.Text;

using EVE.API.Security;
using EVE.Application.Abstractions.Security;
using EVE.Infrastructure.Persistence;
using EVE.Infrastructure.Persistence.Entities;
using EVE.Infrastructure.Security;

using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi;

using EVE.API.Security.Authorization;

var builder = WebApplication.CreateBuilder(args);

// =============================================
// WINDOWS SERVICE
// =============================================

builder.Services.AddWindowsService(options =>
{
    options.ServiceName = "EVE-API";
});

// =============================================
// SECURITY - JWT CONFIGURATION
// =============================================

var jwtKey = builder.Configuration["Jwt:Key"];
var jwtIssuer = builder.Configuration["Jwt:Issuer"];
var jwtAudience = builder.Configuration["Jwt:Audience"];

if (string.IsNullOrWhiteSpace(jwtKey) ||
    string.IsNullOrWhiteSpace(jwtIssuer) ||
    string.IsNullOrWhiteSpace(jwtAudience))
{
    throw new InvalidOperationException(
        "As configurações JWT não foram encontradas."
    );
}

var keyBytes = Encoding.UTF8.GetBytes(jwtKey);

if (keyBytes.Length < 32)
{
    throw new InvalidOperationException(
        "A chave JWT deve possuir pelo menos 32 bytes."
    );
}

builder.Services
    .AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuerSigningKey = true,

            IssuerSigningKey = new SymmetricSecurityKey(keyBytes),

            ValidateIssuer = true,
            ValidIssuer = jwtIssuer,

            ValidateAudience = true,
            ValidAudience = jwtAudience,

            ValidateLifetime = true,
            ClockSkew = TimeSpan.FromSeconds(30),

            NameClaimType = ClaimTypes.NameIdentifier,
            RoleClaimType = ClaimTypes.Role
        };
    });

// =============================================
// SECURITY - AUTHORIZATION POLICIES
// =============================================

builder.Services.AddAuthorization(options =>
{
    // Token temporário: somente seleção de instituição.
    options.AddPolicy("CompanySelection", policy =>
    {
        policy.RequireAuthenticatedUser();
        policy.RequireClaim("token_type", "company_selection");
    });

    // Token definitivo: acesso ao ERP.
    options.AddPolicy("AccessToken", policy =>
    {
        policy.RequireAuthenticatedUser();
        policy.RequireClaim("token_type", "access");
    });

    // Por padrão, endpoints exigem token definitivo.
    options.FallbackPolicy = new AuthorizationPolicyBuilder()
        .RequireAuthenticatedUser()
        .RequireClaim("token_type", "access")
        .Build();
});

// =============================================
// SECURITY - PERMISSION AUTHORIZATION
// =============================================

// Responsável por fornecer políticas de permissão dinâmicas.
builder.Services.AddSingleton<
    IAuthorizationPolicyProvider,
    PermissionPolicyProvider
>();

// Responsável por verificar as permissões presentes no JWT.
builder.Services.AddScoped<
    IAuthorizationHandler,
    PermissionAuthorizationHandler
>();

// =============================================
// SECURITY - AUTHENTICATION SERVICES
// =============================================

builder.Services.AddScoped<IAuthService, AuthService>();

builder.Services.AddScoped<IJwtTokenService, JwtTokenService>();

builder.Services.AddScoped<IPasswordHasher<User>, PasswordHasher<User>>();

builder.Services.AddScoped<
    ITenantMembershipValidator,
    TenantMembershipValidator
>();

builder.Services.AddScoped<TenantMembershipMiddleware>();

// =============================================
// SECURITY - CURRENT TENANT
// =============================================

builder.Services.AddHttpContextAccessor();

builder.Services.AddScoped<ICurrentTenant, HttpCurrentTenant>();

// =============================================
// DATABASE - SQL SERVER
// =============================================

var connectionString = builder.Configuration
    .GetConnectionString("EveDatabase");

if (string.IsNullOrWhiteSpace(connectionString))
{
    throw new InvalidOperationException(
        "A connection string 'EveDatabase' não foi configurada."
    );
}

builder.Services.AddScoped<LoginDatabaseContext>();

builder.Services.AddScoped<TenantValidationContext>();

builder.Services.AddScoped<TenantSessionContextInterceptor>();

builder.Services.AddDbContext<EveDbContext>(
    (serviceProvider, options) =>
    {
        options.UseSqlServer(connectionString);

        options.AddInterceptors(
            serviceProvider.GetRequiredService<TenantSessionContextInterceptor>()
        );
    }
);

// =============================================
// CONTROLLERS AND OPENAPI
// =============================================

builder.Services.AddControllers();

builder.Services.AddOpenApi(options =>
{
    // Define autenticação JWT para o botão Authorize.
    options.AddDocumentTransformer((document, context, cancellationToken) =>
    {
        document.Components ??= new OpenApiComponents();

        document.Components.SecuritySchemes ??=
            new Dictionary<string, IOpenApiSecurityScheme>();

        document.Components.SecuritySchemes["Bearer"] =
            new OpenApiSecurityScheme
            {
                Type = SecuritySchemeType.Http,
                Scheme = "bearer",
                BearerFormat = "JWT",
                Description = "Informe somente o token JWT, sem escrever Bearer."
            };

        return Task.CompletedTask;
    });

    // Aplica autenticação somente aos endpoints protegidos.
    options.AddOperationTransformer((operation, context, cancellationToken) =>
    {
        var allowAnonymous = context.Description
            .ActionDescriptor.EndpointMetadata
            .OfType<AllowAnonymousAttribute>()
            .Any();

        if (allowAnonymous)
        {
            return Task.CompletedTask;
        }

        operation.Security ??= new List<OpenApiSecurityRequirement>();

        var requirement = new OpenApiSecurityRequirement
        {
            [new OpenApiSecuritySchemeReference(
                "Bearer",
                context.Document
            )] = new List<string>()
        };

        operation.Security.Add(requirement);

        return Task.CompletedTask;
    });
});

// =============================================
// APPLICATION
// =============================================

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi().AllowAnonymous();

    app.UseSwaggerUI(options =>
    {
        options.SwaggerEndpoint(
            "/openapi/v1.json",
            "EVE ERP API v1"
        );

        options.RoutePrefix = "swagger";
        options.DisplayRequestDuration();
    });
}

app.UseHttpsRedirection();

app.UseAuthentication();

app.UseMiddleware<TenantMembershipMiddleware>();

app.UseAuthorization();

app.MapControllers();

app.Run();

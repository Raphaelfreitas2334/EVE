using System;
using System.Data;
using System.Data.Common;
using System.Threading;
using System.Threading.Tasks;

using EVE.Application.Abstractions.Security;

using Microsoft.EntityFrameworkCore.Diagnostics;

namespace EVE.Infrastructure.Persistence;

public sealed class TenantSessionContextInterceptor : DbConnectionInterceptor
{
    private readonly ICurrentTenant _currentTenant;
    private readonly LoginDatabaseContext _loginDatabaseContext;
    private readonly TenantValidationContext _tenantValidationContext;

    public TenantSessionContextInterceptor(
        ICurrentTenant currentTenant,
        LoginDatabaseContext loginDatabaseContext,
        TenantValidationContext tenantValidationContext)
    {
        _currentTenant = currentTenant
            ?? throw new ArgumentNullException(nameof(currentTenant));

        _loginDatabaseContext = loginDatabaseContext
            ?? throw new ArgumentNullException(nameof(loginDatabaseContext));

        _tenantValidationContext = tenantValidationContext
            ?? throw new ArgumentNullException(nameof(tenantValidationContext));
    }

    public override void ConnectionOpened(
        DbConnection connection,
        ConnectionEndEventData eventData)
    {
        using var command = CreateSessionContextCommand(connection);

        command.ExecuteNonQuery();
    }

    public override async Task ConnectionOpenedAsync(
        DbConnection connection,
        ConnectionEndEventData eventData,
        CancellationToken cancellationToken = default)
    {
        await using var command =
            CreateSessionContextCommand(connection);

        await command.ExecuteNonQueryAsync(cancellationToken);
    }

    private DbCommand CreateSessionContextCommand(
        DbConnection connection)
    {
        var command = connection.CreateCommand();

        // Resolve os identificadores considerando
        // o contexto de validação, o JWT e o login global.

        var userId =
            _tenantValidationContext.UserId
            ?? _currentTenant.UserId
            ?? _loginDatabaseContext.UserId;

        var companyId =
            _tenantValidationContext.CompanyId
            ?? _currentTenant.CompanyId;

        var membershipId =
            _tenantValidationContext.MembershipId
            ?? _currentTenant.MembershipId;

        var validationWasRequested =
            _tenantValidationContext.UserId.HasValue;

        var isCompanyDiscovery =
            _loginDatabaseContext.IsCompanyDiscovery ||
            (
                !validationWasRequested &&
                _currentTenant.UserId.HasValue &&
                !_currentTenant.CompanyId.HasValue &&
                !_currentTenant.MembershipId.HasValue
            );

        // Cada parâmetro aparece uma única vez no comando.
        command.CommandText = @"
            EXEC sys.sp_set_session_context
                @key = N'CompanyId',
                @value = @companyId,
                @read_only = 1;

            EXEC sys.sp_set_session_context
                @key = N'MembershipId',
                @value = @membershipId,
                @read_only = 1;

            EXEC sys.sp_set_session_context
                @key = N'TenantMembershipValidated',
                @value = @membershipValidated,
                @read_only = 1;

            EXEC sys.sp_set_session_context
                @key = N'TenantMembershipValidationInProgress',
                @value = @validationInProgress,
                @read_only = 1;

            EXEC sys.sp_set_session_context
                @key = N'UserId',
                @value = @userId,
                @read_only = 1;

            EXEC sys.sp_set_session_context
                @key = N'CompanyDiscovery',
                @value = @companyDiscovery,
                @read_only = 1;
        ";

        AddParameter(command, "@companyId", DbType.Int64, companyId);

        AddParameter(command, "@membershipId", DbType.Int64, membershipId);

        AddParameter(
            command,
            "@membershipValidated",
            DbType.Boolean,
            _tenantValidationContext.IsValidated
        );

        AddParameter(
            command,
            "@validationInProgress",
            DbType.Boolean,
            _tenantValidationContext.IsValidationInProgress
        );

        AddParameter(command, "@userId", DbType.Int64, userId);

        AddParameter(
            command,
            "@companyDiscovery",
            DbType.Boolean,
            isCompanyDiscovery
        );

        return command;
    }

    private static void AddParameter(
        DbCommand command,
        string name,
        DbType dbType,
        object? value)
    {
        var parameter = command.CreateParameter();

        parameter.ParameterName = name;
        parameter.DbType = dbType;
        parameter.Value = value ?? DBNull.Value;

        command.Parameters.Add(parameter);
    }
}
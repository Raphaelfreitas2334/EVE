
using System;
using System.Collections.Generic;
using System.Linq;
using System.Reflection;
using System.Threading;
using System.Threading.Tasks;
using EVE.Application.Abstractions.Security;
using Microsoft.EntityFrameworkCore;

namespace EVE.Infrastructure.Persistence;

public partial class EveDbContext
{
    private static readonly HashSet<string> TenantSchemas = new(
        StringComparer.OrdinalIgnoreCase
    )
    {
        "academic",
        "attendance",
        "grades",
        "ai",
        "audit",
        "billing"
    };

    private ICurrentTenant? _currentTenant;

    public EveDbContext(
        DbContextOptions<EveDbContext> options,
        ICurrentTenant currentTenant
    ) : this(options)
    {
        _currentTenant = currentTenant
            ?? throw new ArgumentNullException(nameof(currentTenant));
    }

    private long CurrentCompanyId => _currentTenant?.CompanyId ?? 0;

    // Configura os filtros globais de consulta.
    partial void OnModelCreatingPartial(ModelBuilder modelBuilder)
    {
        var tenantEntities = modelBuilder.Model
            .GetEntityTypes()
            .Where(entityType =>
                entityType.ClrType != null &&
                TenantSchemas.Contains(entityType.GetSchema() ?? string.Empty) &&
                entityType.FindProperty("CompanyId")?.ClrType == typeof(long)
            )
            .ToList();

        var filterMethod = typeof(EveDbContext).GetMethod(
            nameof(ApplyCompanyFilter),
            BindingFlags.Instance | BindingFlags.NonPublic
        );

        if (filterMethod == null)
        {
            throw new InvalidOperationException(
                "Não foi possível localizar o método de filtro multiempresa."
            );
        }

        foreach (var entityType in tenantEntities)
        {
            var genericMethod = filterMethod.MakeGenericMethod(
                entityType.ClrType
            );

            genericMethod.Invoke(this, new object[] { modelBuilder });
        }
    }

    private void ApplyCompanyFilter<TEntity>(ModelBuilder modelBuilder)
        where TEntity : class
    {
        modelBuilder.Entity<TEntity>().HasQueryFilter(
            entity => EF.Property<long>(
                entity,
                "CompanyId"
            ) == CurrentCompanyId
        );
    }

    // Identifica entidades que pertencem aos schemas com isolamento.
    private bool IsTenantScopedEntity(
        Microsoft.EntityFrameworkCore.ChangeTracking.EntityEntry entry
    )
    {
        return
            TenantSchemas.Contains(entry.Metadata.GetSchema() ?? string.Empty) &&
            entry.Metadata.FindProperty("CompanyId")?.ClrType == typeof(long);
    }

    // Verifica o CompanyId antes de salvar alterações.
    private void ValidateTenantWrites()
    {
        foreach (var entry in ChangeTracker.Entries())
        {
            if (entry.State is not (
                EntityState.Added or
                EntityState.Modified or
                EntityState.Deleted
            ))
            {
                continue;
            }

            if (!IsTenantScopedEntity(entry))
            {
                continue;
            }

            if (CurrentCompanyId <= 0)
            {
                throw new InvalidOperationException(
                    "Não é possível gravar dados institucionais " +
                    "sem uma instituição autenticada e selecionada."
                );
            }

            var companyProperty = entry.Property("CompanyId");

            object?[] valuesToValidate;

            switch (entry.State)
            {
                case EntityState.Added:
                    valuesToValidate = new[]
                    {
                        companyProperty.CurrentValue
                    };
                    break;

                case EntityState.Modified:
                    valuesToValidate = new[]
                    {
                        companyProperty.OriginalValue,
                        companyProperty.CurrentValue
                    };
                    break;

                case EntityState.Deleted:
                    valuesToValidate = new[]
                    {
                        companyProperty.OriginalValue
                    };
                    break;

                default:
                    continue;
            }

            foreach (var value in valuesToValidate)
            {
                if (value is not long entityCompanyId ||
                    entityCompanyId != CurrentCompanyId)
                {
                    throw new InvalidOperationException(
                        "Operação bloqueada: o registro pertence a outra " +
                        "instituição ou possui CompanyId incompatível " +
                        "com a instituição autenticada."
                    );
                }
            }
        }
    }

    // Proteção para gravações síncronas.
    public override int SaveChanges()
    {
        return SaveChanges(true);
    }

    public override int SaveChanges(
        bool acceptAllChangesOnSuccess
    )
    {
        ValidateTenantWrites();

        return base.SaveChanges(acceptAllChangesOnSuccess);
    }

    // Proteção para gravações assíncronas.
    public override Task<int> SaveChangesAsync(
        CancellationToken cancellationToken = default
    )
    {
        return SaveChangesAsync(true, cancellationToken);
    }

    public override Task<int> SaveChangesAsync(
        bool acceptAllChangesOnSuccess,
        CancellationToken cancellationToken = default
    )
    {
        ValidateTenantWrites();

        return base.SaveChangesAsync(
            acceptAllChangesOnSuccess,
            cancellationToken
        );
    }
}

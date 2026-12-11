using System;
using System.Collections.Generic;

namespace EVE.Infrastructure.Persistence.Entities;

public partial class Subscription
{
    public long SubscriptionId { get; set; }

    public long CompanyId { get; set; }

    public long PlanId { get; set; }

    public long? PlanPriceId { get; set; }

    public string PlanCodeSnapshot { get; set; } = null!;

    public string PlanNameSnapshot { get; set; } = null!;

    public byte BillingPeriodMonths { get; set; }

    public decimal BasePriceAmount { get; set; }

    public string CurrencyCode { get; set; } = null!;

    public string SubscriptionStatus { get; set; } = null!;

    public DateTime? StartedAt { get; set; }

    public DateOnly? CurrentPeriodStart { get; set; }

    public DateOnly? CurrentPeriodEnd { get; set; }

    public bool CancelAtPeriodEnd { get; set; }

    public DateTime? CancelledAt { get; set; }

    public DateTime CreatedAt { get; set; }

    public DateTime? UpdatedAt { get; set; }

    public virtual ICollection<CheckoutSession> CheckoutSessions { get; set; } = new List<CheckoutSession>();

    public virtual Company Company { get; set; } = null!;

    public virtual ICollection<Invoice> Invoices { get; set; } = new List<Invoice>();

    public virtual Plan Plan { get; set; } = null!;

    public virtual PlanPrice? PlanPrice { get; set; }

    public virtual ICollection<SubscriptionAddOn> SubscriptionAddOns { get; set; } = new List<SubscriptionAddOn>();

    public virtual ICollection<SubscriptionAgreement> SubscriptionAgreements { get; set; } = new List<SubscriptionAgreement>();

    public virtual ICollection<SubscriptionFeature> SubscriptionFeatures { get; set; } = new List<SubscriptionFeature>();

    public virtual ICollection<SubscriptionLimit> SubscriptionLimits { get; set; } = new List<SubscriptionLimit>();

    public virtual ICollection<SubscriptionModule> SubscriptionModules { get; set; } = new List<SubscriptionModule>();

    public virtual ICollection<SubscriptionPolicy> SubscriptionPolicies { get; set; } = new List<SubscriptionPolicy>();

    public virtual ICollection<SubscriptionUsage> SubscriptionUsages { get; set; } = new List<SubscriptionUsage>();
}

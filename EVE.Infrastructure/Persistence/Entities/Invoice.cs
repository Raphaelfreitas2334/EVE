using System;
using System.Collections.Generic;

namespace EVE.Infrastructure.Persistence.Entities;

public partial class Invoice
{
    public long InvoiceId { get; set; }

    public long CompanyId { get; set; }

    public long SubscriptionId { get; set; }

    public string InvoiceNumber { get; set; } = null!;

    public DateOnly IssueDate { get; set; }

    public DateOnly DueDate { get; set; }

    public decimal SubtotalAmount { get; set; }

    public decimal DiscountAmount { get; set; }

    public decimal TotalAmount { get; set; }

    public string CurrencyCode { get; set; } = null!;

    public string InvoiceStatus { get; set; } = null!;

    public string? ExternalInvoiceReference { get; set; }

    public DateTime CreatedAt { get; set; }

    public virtual ICollection<Payment> Payments { get; set; } = new List<Payment>();

    public virtual Subscription Subscription { get; set; } = null!;
}

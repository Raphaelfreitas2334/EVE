using System;
using System.Collections.Generic;

namespace EVE.Infrastructure.Persistence.Entities;

public partial class AttendanceRecord
{
    public long AttendanceRecordId { get; set; }

    public long CompanyId { get; set; }

    public long AttendanceSessionId { get; set; }

    public long EnrollmentId { get; set; }

    public long ClassId { get; set; }

    public string AttendanceStatus { get; set; } = null!;

    public short? AttendedMinutes { get; set; }

    public string? Justification { get; set; }

    public string? Notes { get; set; }

    public DateTime RecordedAt { get; set; }

    public DateTime? UpdatedAt { get; set; }

    public virtual AttendanceSession AttendanceSession { get; set; } = null!;

    public virtual Enrollment Enrollment { get; set; } = null!;
}

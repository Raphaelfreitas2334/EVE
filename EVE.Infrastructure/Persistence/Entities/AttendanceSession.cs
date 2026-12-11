using System;
using System.Collections.Generic;

namespace EVE.Infrastructure.Persistence.Entities;

public partial class AttendanceSession
{
    public long AttendanceSessionId { get; set; }

    public long CompanyId { get; set; }

    public long ClassDisciplineId { get; set; }

    public long ClassId { get; set; }

    public DateOnly SessionDate { get; set; }

    public TimeOnly? StartTime { get; set; }

    public TimeOnly? EndTime { get; set; }

    public short DurationMinutes { get; set; }

    public string? LessonTopic { get; set; }

    public string? Observations { get; set; }

    public string SessionStatus { get; set; } = null!;

    public long? CreatedByMembershipId { get; set; }

    public DateTime CreatedAt { get; set; }

    public DateTime? UpdatedAt { get; set; }

    public virtual ICollection<AttendanceRecord> AttendanceRecords { get; set; } = new List<AttendanceRecord>();

    public virtual ClassDiscipline ClassDiscipline { get; set; } = null!;

    public virtual UserCompany? UserCompany { get; set; }
}

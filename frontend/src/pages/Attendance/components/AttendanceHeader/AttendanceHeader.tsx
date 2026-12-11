import "./AttendanceHeader.css";

import { CalendarCheck } from "lucide-react";

const AttendanceHeader = () => (
  <header className="attendance-header">
    <svg
      className="attendance-header-wave"
      viewBox="0 0 1200 90"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d="M0 68 C170 80 240 68 355 50 S530 14 630 40 S800 74 930 38 S1105 22 1200 58" />
      <path d="M0 73 C170 85 240 73 355 55 S530 19 630 45 S800 79 930 43 S1105 27 1200 63" />
      <path d="M0 78 C170 90 240 78 355 60 S530 24 630 50 S800 84 930 48 S1105 32 1200 68" />
      <path className="attendance-header-wave-highlight" d="M0 68 C170 80 240 68 355 50 S530 14 630 40 S800 74 930 38 S1105 22 1200 58" />
    </svg>

    <div className="attendance-header-title">
      <div className="attendance-header-icon" aria-hidden="true">
        <CalendarCheck size={26} />
      </div>
      <div>
        <h1>Presenças</h1>
        <p>Acompanhe a frequência dos alunos, identifique riscos de evasão e monitore indicadores por turma.</p>
      </div>
    </div>
  </header>
);

export default AttendanceHeader;

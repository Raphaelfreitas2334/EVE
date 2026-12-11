import "./Attendance.css";

import EveHorizontalBarChart from "../../components/UI/Chart/HorizontalBarChart";
import Panel from "../../components/UI/Panel/Panel";
import useAttendance from "./hooks/useAttendance";
import AttendanceDistribution from "./components/AttendanceDistribution";
import AttendanceFilters from "./components/AttendanceFilters";
import AttendanceHeader from "./components/AttendanceHeader";
import AttendanceOverview from "./components/AttendanceOverview";
import AttendanceRiskRanking from "./components/AttendanceRiskRanking";
import AttendanceStats from "./components/AttendanceStats";
import AttendanceTable from "./components/AttendanceTable";
import AttendanceTrendChart from "./components/AttendanceTrendChart";

const Attendance = () => {
  const {
    filters,
    stats,
    overview,
    trend,
    distribution,
    ranking,
    table,
    filteredAttendance,
    filteredClasses,
    setPeriod,
    setSearch,
    setCourse,
    setClassroom,
    setStatus,
    clearFilters,
  } = useAttendance();

  const primaryColor =
    getComputedStyle(document.documentElement).getPropertyValue("--primary").trim() || "#6D28D9";

  return (
    <main className="attendance">
      <AttendanceHeader />

      <AttendanceFilters
        filters={filters}
        onSearchChange={setSearch}
        onCourseChange={setCourse}
        onPeriodChange={setPeriod}
        onClassroomChange={setClassroom}
        onStatusChange={setStatus}
        onClearFilters={clearFilters}
      />

      <AttendanceStats stats={stats} />

      <section className="attendance-overview-grid" aria-label="Resumo da frequência">
        <Panel title="Resumo por Curso">
          <AttendanceOverview items={overview} />
        </Panel>

        <Panel title="Distribuição da Frequência">
          <AttendanceDistribution
            data={distribution.data}
            averageFrequency={stats.averageFrequency}
          />
        </Panel>
      </section>

      <section className="attendance-insights-grid" aria-label="Indicadores por turma e alunos em risco">
        <Panel title="Frequência por Turma">
          <div className="attendance-trend-section">
            <AttendanceTrendChart data={trend} />
            <div className="attendance-chart-divider">
              <span>Alunos por turma</span>
            </div>
            <EveHorizontalBarChart
              labels={filteredClasses.map((item) => item.classroom)}
              data={filteredClasses.map((item) => item.students)}
              colors={[primaryColor]}
              gridColor="rgba(216, 197, 255, .14)"
              unit="alunos"
              height={175}
            />
          </div>
        </Panel>

        <Panel title="Alunos com Baixa Frequência">
          <AttendanceRiskRanking students={ranking} />
        </Panel>
      </section>

      <Panel title="Lista de Presenças">
        <div className="attendance-table">
          <AttendanceTable rows={table.rows} allRows={filteredAttendance} table={table} />
        </div>
      </Panel>
    </main>
  );
};

export default Attendance;

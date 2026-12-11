import "./Subjects.css";

import Panel from "../../components/UI/Panel/Panel";
import useSubjects from "./hooks/useSubjects";
import SubjectsFilters from "./components/SubjectsFilters";
import SubjectsHeader from "./components/SubjectsHeader";
import SubjectsOverview from "./components/SubjectsOverview";
import SubjectsStats from "./components/SubjectsStats";
import SubjectsSummary from "./components/SubjectsSummary";
import SubjectsTable from "./components/SubjectsTable";
import SubjectsWorkloadChart from "./components/SubjectsWorkloadChart";

const Subjects = () => {
  const {
    filters,
    filteredSubjects,
    table,
    setSearch,
    setCourse,
    setPeriod,
    setStatus,
  } = useSubjects();

  return (
    <main className="subjects-page">
      <SubjectsHeader />

      <div className="subjects-content">
        <section className="subjects-main" aria-label="Disciplinas">
          <SubjectsStats subjects={filteredSubjects} />

          <SubjectsFilters
            search={filters.search}
            course={filters.course}
            period={filters.period}
            status={filters.status}
            courseOptions={filters.courseOptions}
            periodOptions={filters.periodOptions}
            statusOptions={filters.statusOptions}
            onSearchChange={setSearch}
            onCourseChange={setCourse}
            onPeriodChange={setPeriod}
            onStatusChange={setStatus}
          />

          <Panel title="Lista de Disciplinas">
            <SubjectsTable subjects={table.rows} allSubjects={filteredSubjects} table={table} />
          </Panel>
        </section>

        <aside className="subjects-sidebar" aria-label="Indicadores por curso">
          <SubjectsOverview subjects={filteredSubjects} />
          <SubjectsWorkloadChart subjects={filteredSubjects} />
          <SubjectsSummary subjects={filteredSubjects} />
        </aside>
      </div>
    </main>
  );
};

export default Subjects;

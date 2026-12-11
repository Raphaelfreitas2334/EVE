import "./Students.css";
import { useState } from "react";
import Panel from "../../components/UI/Panel/Panel";
import StudentHeader from "./components/StudentHeader";
import StudentStats from "./components/StudentStats";
import StudentsFilters from "./components/StudentsFilters";
import StudentTable from "./components/StudentTable/StudentTable";
import CreateStudentDialog from "./dialogs/CreateStudentDialog";
import useStudents from "./hooks/useStudents";

const Students = () => {
  const [isCreateStudentDialogOpen, setIsCreateStudentDialogOpen] = useState(false);
  const {
    filters,
    stats,
    filteredStudents,
    table,
    setCourse,
    setClassroom,
    setYear,
    setBimester,
    setPeriod,
    clearFilters,
  } = useStudents();

  return (
    <main className="students">
      <StudentHeader onCreate={() => setIsCreateStudentDialogOpen(true)} />

      <StudentsFilters
        filters={filters}
        onCourseChange={setCourse}
        onClassroomChange={setClassroom}
        onYearChange={setYear}
        onBimesterChange={setBimester}
        onPeriodChange={setPeriod}
        onClearFilters={clearFilters}
      />

      <StudentStats stats={stats} />

      <section className="students-content">
        <div className="students-main">
          <Panel title="Lista de Alunos">
            <StudentTable students={table.rows} allStudents={filteredStudents} table={table} />
          </Panel>
        </div>
      </section>

      <CreateStudentDialog
        open={isCreateStudentDialogOpen}
        onClose={() => setIsCreateStudentDialogOpen(false)}
      />
    </main>
  );
};

export default Students;

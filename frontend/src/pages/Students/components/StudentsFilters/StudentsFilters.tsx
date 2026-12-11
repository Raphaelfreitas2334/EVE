import "./StudentsFilters.css";
import { Filter, RotateCcw } from "lucide-react";
import EveButton from "../../../../components/UI/Button";
import EveSelect from "../../../../components/UI/Select";

interface StudentsFiltersProps {
  filters: {
    course: string;
    classroom: string;
    year: string;
    bimester: string;
    period: string;
    courseOptions: string[];
    classroomOptions: string[];
    yearOptions: string[];
    bimesterOptions: string[];
    periodOptions: string[];
  };
  onCourseChange: (value: string) => void;
  onClassroomChange: (value: string) => void;
  onYearChange: (value: string) => void;
  onBimesterChange: (value: string) => void;
  onPeriodChange: (value: string) => void;
  onClearFilters: () => void;
}

const StudentsFilters = ({
  filters,
  onCourseChange,
  onClassroomChange,
  onYearChange,
  onBimesterChange,
  onPeriodChange,
  onClearFilters,
}: StudentsFiltersProps) => (
  <section className="students-filters">
    <div className="students-filters-header">
      <div className="students-filter-icon"><Filter size={19} /></div>
      <div>
        <h2>Contexto Atual</h2>
        <p>Defina o contexto para visualizar os dados dos alunos.</p>
      </div>
    </div>

    <div className="students-filters-fields">
      <EveSelect
        label="Curso"
        value={filters.course}
        placeholder="Selecione..."
        options={[
          { label: "Todos", value: "" },
          ...filters.courseOptions.map((course) => ({ label: course, value: course })),
        ]}
        onChange={onCourseChange}
      />
      <EveSelect
        label="Turma"
        value={filters.classroom}
        placeholder="Selecione..."
        options={[
          { label: "Todas", value: "" },
          ...filters.classroomOptions.map((classroom) => ({ label: classroom, value: classroom })),
        ]}
        onChange={onClassroomChange}
      />
      <EveSelect
        label="Ano"
        value={filters.year}
        placeholder="Selecione..."
        options={[
          { label: "Todos", value: "" },
          ...filters.yearOptions.map((year) => ({ label: year, value: year })),
        ]}
        onChange={onYearChange}
      />
      <EveSelect
        label="Bimestre"
        value={filters.bimester}
        placeholder="Selecione..."
        options={[
          { label: "Todos", value: "" },
          ...filters.bimesterOptions.map((bimester) => ({
            label: bimester + "º Bimestre",
            value: bimester,
          })),
        ]}
        onChange={onBimesterChange}
      />
      <EveSelect
        label="Período"
        value={filters.period}
        placeholder="Selecione..."
        options={[
          { label: "Todos", value: "" },
          ...filters.periodOptions.map((period) => ({ label: period, value: period })),
        ]}
        onChange={onPeriodChange}
      />
      <div className="students-filters-clear">
        <EveButton
          variant="outline"
          className="students-clear-button"
          icon={<RotateCcw size={16} />}
          onClick={onClearFilters}
        >
          Limpar
        </EveButton>
      </div>
    </div>
  </section>
);

export default StudentsFilters;

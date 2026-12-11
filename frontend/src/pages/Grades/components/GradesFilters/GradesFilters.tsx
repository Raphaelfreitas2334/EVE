import "./GradesFilters.css";

import { ListFilter, RotateCcw } from "lucide-react";
import EveButton from "../../../../components/UI/Button";
import EveSearch from "../../../../components/UI/Search";
import EveSelect from "../../../../components/UI/Select";

interface GradesFiltersProps {
  filters: {
    search: string;
    course: string;
    period: string;
    classroom: string;
    status: string;
    courseOptions: string[];
    periodOptions: string[];
    classroomOptions: string[];
    statusOptions: string[];
  };
  onSearchChange: (value: string) => void;
  onCourseChange: (value: string) => void;
  onPeriodChange: (value: string) => void;
  onClassroomChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onClearFilters: () => void;
}

const GradesFilters = ({
  filters,
  onSearchChange,
  onCourseChange,
  onPeriodChange,
  onClassroomChange,
  onStatusChange,
  onClearFilters,
}: GradesFiltersProps) => (
  <section className="grades-filters" aria-label="Contexto e filtros de notas">
    <div className="grades-filters-heading">
      <div className="grades-filters-icon" aria-hidden="true">
        <ListFilter size={18} />
      </div>
      <div>
        <h2>Contexto e filtros</h2>
        <p>Refine os dados para analisar o desempenho acadêmico.</p>
      </div>
    </div>

    <div className="grades-filters-fields">
      <div className="grades-filter-search">
        <label htmlFor="grades-student-search">Pesquisar aluno</label>
        <EveSearch
          id="grades-student-search"
          value={filters.search}
          placeholder="Pesquisar aluno..."
          onChange={onSearchChange}
          aria-label="Pesquisar aluno"
        />
      </div>

      <div className="grades-filter-select">
        <EveSelect
          label="Curso"
          value={filters.course}
          placeholder="Todos"
          options={filters.courseOptions.map((course) => ({ value: course, label: course }))}
          onChange={onCourseChange}
        />
      </div>

      <div className="grades-filter-select">
        <EveSelect
          label="Turma"
          value={filters.classroom}
          placeholder="Todas"
          options={filters.classroomOptions.map((classroom) => ({ value: classroom, label: classroom }))}
          onChange={onClassroomChange}
        />
      </div>

      <div className="grades-filter-select">
        <EveSelect
          label="Período"
          value={filters.period}
          placeholder="Todos"
          options={filters.periodOptions.map((period) => ({ value: period, label: period }))}
          onChange={onPeriodChange}
        />
      </div>

      <div className="grades-filter-select">
        <EveSelect
          label="Status"
          value={filters.status}
          placeholder="Todos"
          options={filters.statusOptions.map((status) => ({ value: status, label: status }))}
          onChange={onStatusChange}
        />
      </div>

      <EveButton
        variant="outline"
        size="sm"
        className="grades-clear-filters"
        icon={<RotateCcw size={15} />}
        onClick={onClearFilters}
      >
        Limpar filtros
      </EveButton>
    </div>
  </section>
);

export default GradesFilters;

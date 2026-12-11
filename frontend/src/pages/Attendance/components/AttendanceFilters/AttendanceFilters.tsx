import "./AttendanceFilters.css";

import { ListFilter, RotateCcw } from "lucide-react";
import EveButton from "../../../../components/UI/Button";
import EveSearch from "../../../../components/UI/Search";
import EveSelect from "../../../../components/UI/Select";

interface AttendanceFiltersProps {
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

const AttendanceFilters = ({
  filters,
  onSearchChange,
  onCourseChange,
  onPeriodChange,
  onClassroomChange,
  onStatusChange,
  onClearFilters,
}: AttendanceFiltersProps) => (
  <section className="attendance-filters" aria-label="Contexto e filtros de presença">
    <div className="attendance-filters-heading">
      <div className="attendance-filters-icon" aria-hidden="true">
        <ListFilter size={18} />
      </div>
      <div>
        <h2>Contexto e filtros</h2>
        <p>Filtre os registros de presença conforme sua necessidade.</p>
      </div>
    </div>

    <div className="attendance-filters-fields">
      <div className="attendance-filter-search">
        <EveSearch
          value={filters.search}
          placeholder="Pesquisar aluno..."
          onChange={onSearchChange}
          aria-label="Pesquisar aluno"
        />
      </div>

      <div className="attendance-filter-select">
        <EveSelect
          value={filters.course}
          placeholder="Todos os cursos"
          options={filters.courseOptions.map((course) => ({ value: course, label: course }))}
          onChange={onCourseChange}
        />
      </div>

      <div className="attendance-filter-select">
        <EveSelect
          value={filters.classroom}
          placeholder="Todas as turmas"
          options={filters.classroomOptions.map((classroom) => ({ value: classroom, label: classroom }))}
          onChange={onClassroomChange}
        />
      </div>

      <div className="attendance-filter-select">
        <EveSelect
          value={filters.period}
          placeholder="Todos os períodos"
          options={filters.periodOptions.map((period) => ({ value: period, label: period }))}
          onChange={onPeriodChange}
        />
      </div>

      <div className="attendance-filter-select">
        <EveSelect
          value={filters.status}
          placeholder="Todos os status"
          options={filters.statusOptions.map((status) => ({ value: status, label: status }))}
          onChange={onStatusChange}
        />
      </div>
    </div>

    <EveButton
      variant="outline"
      size="sm"
      className="attendance-clear-filters"
      icon={<RotateCcw size={15} />}
      onClick={onClearFilters}
    >
      Limpar filtros
    </EveButton>
  </section>
);

export default AttendanceFilters;

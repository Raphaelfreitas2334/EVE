import "./ClassesFilters.css";

import { ListFilter, RotateCcw } from "lucide-react";

import EveButton from "../../../../components/UI/Button";
import EveSearch from "../../../../components/UI/Search";
import EveSelect from "../../../../components/UI/Select";

interface ClassesFiltersProps {
  filters: {
    search: string;
    course: string;
    period: string;
    status: string;
    courseOptions: string[];
    periodOptions: string[];
    statusOptions: string[];
  };
  onSearchChange: (value: string) => void;
  onCourseChange: (value: string) => void;
  onPeriodChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onClearFilters: () => void;
}

const ClassesFilters = ({
  filters,
  onSearchChange,
  onCourseChange,
  onPeriodChange,
  onStatusChange,
  onClearFilters,
}: ClassesFiltersProps) => (
  <section className="classes-filters" aria-label="Contexto e filtros das turmas">
    <div className="classes-filters-heading">
      <div className="classes-filters-icon" aria-hidden="true">
        <ListFilter size={18} />
      </div>
      <div>
        <h2>Contexto e filtros</h2>
        <p>Utilize os filtros para localizar turmas rapidamente.</p>
      </div>
    </div>

    <div className="classes-filters-controls">
      <div className="classes-filters-search">
        <EveSearch
          value={filters.search}
          placeholder="Pesquisar turma..."
          onChange={onSearchChange}
          aria-label="Pesquisar turma"
        />
      </div>

      <div className="classes-filters-select">
        <EveSelect
          value={filters.course}
          placeholder="Todos os cursos"
          options={filters.courseOptions.map((course) => ({ value: course, label: course }))}
          onChange={onCourseChange}
        />
      </div>

      <div className="classes-filters-select">
        <EveSelect
          value={filters.period}
          placeholder="Todos os períodos"
          options={filters.periodOptions.map((period) => ({ value: period, label: period }))}
          onChange={onPeriodChange}
        />
      </div>

      <div className="classes-filters-select">
        <EveSelect
          value={filters.status}
          placeholder="Todos os status"
          options={filters.statusOptions.map((status) => ({ value: status, label: status }))}
          onChange={onStatusChange}
        />
      </div>

      <div className="classes-filters-clear">
        <EveButton
          variant="outline"
          size="sm"
          className="classes-clear-button"
          onClick={onClearFilters}
        >
          <RotateCcw size={15} />
          Limpar
        </EveButton>
      </div>
    </div>
  </section>
);

export default ClassesFilters;

import "./GradesHeader.css";

import { GraduationCap, Plus } from "lucide-react";
import EveButton from "../../../../components/UI/Button";

const GradesHeader = () => (
  <header className="grades-header">
    <svg
      className="grades-header-wave"
      viewBox="0 0 1200 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d="M0 80 C145 85 235 72 340 56 S505 30 590 57 S760 86 865 45 S1055 25 1200 69" />
      <path d="M0 85 C145 90 235 77 340 61 S505 35 590 62 S760 91 865 50 S1055 30 1200 74" />
      <path d="M0 90 C145 95 235 82 340 66 S505 40 590 67 S760 96 865 55 S1055 35 1200 79" />
      <path className="grades-header-wave-highlight" d="M0 80 C145 85 235 72 340 56 S505 30 590 57 S760 86 865 45 S1055 25 1200 69" />
    </svg>

    <div className="grades-header-content">
      <div className="grades-header-title">
        <div className="grades-header-icon" aria-hidden="true">
          <GraduationCap size={29} />
        </div>
        <div>
          <h1>Notas</h1>
          <p>Acompanhe o desempenho dos alunos, analise médias e identifique oportunidades de melhoria.</p>
        </div>
      </div>

      <EveButton
        variant="primary"
        size="md"
        className="grades-launch-button"
        icon={<Plus size={19} />}
        disabled
        title="O fluxo de lançamento de notas ainda não está disponível"
      >
        Lançar notas
      </EveButton>
    </div>
  </header>
);

export default GradesHeader;

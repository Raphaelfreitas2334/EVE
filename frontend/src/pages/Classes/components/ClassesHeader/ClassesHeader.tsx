import "./ClassesHeader.css";
import EveButton from "../../../../components/UI/Button";
import { Plus, UsersRound } from "lucide-react";

const ClassesHeader = () => (
  <header className="classes-header">
    <svg
      className="classes-header-wave"
      viewBox="0 0 1200 90"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d="M0 68 C170 80 240 68 355 50 S530 14 630 40 S800 74 930 38 S1105 22 1200 58" />
      <path d="M0 73 C170 85 240 73 355 55 S530 19 630 45 S800 79 930 43 S1105 27 1200 63" />
      <path d="M0 78 C170 90 240 78 355 60 S530 24 630 50 S800 84 930 48 S1105 32 1200 68" />
      <path className="classes-header-wave-highlight" d="M0 68 C170 80 240 68 355 50 S530 14 630 40 S800 74 930 38 S1105 22 1200 58" />
    </svg>

    <div className="classes-header-title">
      <div className="classes-header-icon" aria-hidden="true">
        <UsersRound size={28} />
      </div>
      <div>
        <h1>Turmas</h1>
        <p>Gerencie todas as turmas da instituição.</p>
      </div>
    </div>

    <EveButton
      className="classes-create-button"
      size="sm"
      icon={<Plus size={18} />}
      disabled
      aria-label="Nova turma"
      title="O cadastro de turmas ainda não está conectado."
    >
      Nova turma
    </EveButton>
  </header>
);

export default ClassesHeader;

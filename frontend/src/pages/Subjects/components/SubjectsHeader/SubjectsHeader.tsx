import "./SubjectsHeader.css";

import { BookOpen, Plus } from "lucide-react";
import EveButton from "../../../../components/UI/Button";

const SubjectsHeader = () => (
  <header className="subjects-header">
    <svg
      className="subjects-header-wave"
      viewBox="0 0 1200 90"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d="M0 68 C170 80 240 68 355 50 S530 14 630 40 S800 74 930 38 S1105 22 1200 58" />
      <path d="M0 73 C170 85 240 73 355 55 S530 19 630 45 S800 79 930 43 S1105 27 1200 63" />
      <path d="M0 78 C170 90 240 78 355 60 S530 24 630 50 S800 84 930 48 S1105 32 1200 68" />
      <path className="subjects-header-wave-highlight" d="M0 68 C170 80 240 68 355 50 S530 14 630 40 S800 74 930 38 S1105 22 1200 58" />
    </svg>

    <div className="subjects-header-title">
      <div className="subjects-header-icon" aria-hidden="true">
        <BookOpen size={27} />
      </div>
      <div>
        <h1>Disciplinas</h1>
        <p>Gerencie todas as disciplinas da instituição.</p>
      </div>
    </div>

    <EveButton
      className="subjects-create-button"
      size="sm"
      icon={<Plus size={18} />}
      disabled
      aria-label="Nova disciplina"
      title="O cadastro de disciplinas ainda não está conectado."
    >
      Nova disciplina
    </EveButton>
  </header>
);

export default SubjectsHeader;

import "./TeachersHeader.css";
import EveButton from "../../../../components/UI/Button";
import { Plus, UsersRound } from "lucide-react";

interface TeachersHeaderProps {
  onCreate: () => void;
}

const TeachersHeader = ({ onCreate }: TeachersHeaderProps) => (
  <header className="teachers-header">
    <svg
      className="teachers-header-wave"
      viewBox="0 0 1200 90"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d="M0 64 C145 78 205 62 320 44 S495 18 600 48 S770 73 905 35 S1080 17 1200 57" />
      <path d="M0 69 C145 83 205 67 320 49 S495 23 600 53 S770 78 905 40 S1080 22 1200 62" />
      <path d="M0 74 C145 88 205 72 320 54 S495 28 600 58 S770 83 905 45 S1080 27 1200 67" />
      <path className="teachers-header-wave-highlight" d="M0 64 C145 78 205 62 320 44 S495 18 600 48 S770 73 905 35 S1080 17 1200 57" />
    </svg>
    <div className="teachers-header-title">
      <div className="teachers-header-icon" aria-hidden="true">
        <UsersRound size={27} />
      </div>
      <div>
        <h1>Professores</h1>
        <p>Gerencie o corpo docente e acompanhe vínculos, disciplinas e carga horária.</p>
      </div>
    </div>

    <EveButton
      className="teachers-create-button"
      size="sm"
      icon={<Plus size={18} />}
      onClick={onCreate}
    >
      Novo professor
    </EveButton>
  </header>
);

export default TeachersHeader;

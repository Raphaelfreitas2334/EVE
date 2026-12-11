import "./StudentHeader.css";
import EveButton from "../../../../components/UI/Button";
import { GraduationCap, Plus } from "lucide-react";

interface StudentHeaderProps {
  onCreate: () => void;
}

const StudentHeader = ({ onCreate }: StudentHeaderProps) => (
  <header className="student-header">
    <div className="student-header-title">
      <div className="student-header-icon">
        <GraduationCap size={30} />
      </div>
      <div>
        <h1>Alunos</h1>
        <p>Gerencie os alunos da instituição e acompanhe seu desempenho acadêmico.</p>
      </div>
    </div>

    <EveButton
      className="students-create-button"
      size="md"
      icon={<Plus size={18} />}
      onClick={onCreate}
    >
      Novo aluno
    </EveButton>
  </header>
);

export default StudentHeader;

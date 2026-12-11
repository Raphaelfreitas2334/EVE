import "./DashboardPulse.css";
import PulseCard from "./PulseCard";
import { GraduationCap, School, Users, Activity } from "lucide-react";

const DashboardPulse = () => (
  <section className="dashboard-pulse">
    <div className="dashboard-section-heading dashboard-pulse-header">
      <div className="dashboard-section-icon pulse-heading-icon">
        <Activity size={15} />
      </div>
      <div>
        <h2>Pulso da instituição</h2>
        <p>Resumo dos principais acontecimentos da semana.</p>
      </div>
    </div>

    <div className="dashboard-pulse-grid">
      <PulseCard
        icon={<Users size={14} />}
        title="Corpo docente"
        items={[
          { status: "danger", text: "3 professores não registraram presença." },
          { status: "warning", text: "2 diários estão pendentes." },
          { status: "success", text: "1 aula sem fechamento." },
        ]}
        action="Ver detalhes"
      />
      <PulseCard
        icon={<GraduationCap size={14} />}
        title="Alunos"
        items={[
          { status: "danger", text: "João possui 8 faltas." },
          { status: "warning", text: "Maria está em risco de evasão." },
          { status: "success", text: "Pedro recuperou sua média." },
        ]}
        action="Ver detalhes"
      />
      <PulseCard
        icon={<School size={14} />}
        title="Turmas"
        items={[
          { status: "danger", text: "ADS-2 possui menor média." },
          { status: "warning", text: "DS-3 caiu na frequência." },
          { status: "success", text: "ADM-1 é destaque da semana." },
        ]}
        action="Ver detalhes"
      />
    </div>
  </section>
);

export default DashboardPulse;

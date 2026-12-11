import "./DashboardActivities.css";
import {
  BookOpen,
  CalendarCheck,
  FileText,
  UserPlus,
} from "lucide-react";

const activities = [
  {
    icon: <CalendarCheck size={14} />,
    tone: "green",
    title: "Professor Carlos registrou presença",
    detail: "ADS-1 · há 5 min",
    label: "Presença",
    time: "10:24",
  },
  {
    icon: <BookOpen size={14} />,
    tone: "violet",
    title: "Notas de Matemática publicadas",
    detail: "2º Bimestre",
    label: "Notas",
    time: "09:47",
  },
  {
    icon: <UserPlus size={14} />,
    tone: "amber",
    title: "Novo aluno matriculado",
    detail: "Curso de Data Science",
    label: "Matrícula",
    time: "09:12",
  },
  {
    icon: <FileText size={14} />,
    tone: "rose",
    title: "Professor João não lançou frequência",
    detail: "Turma DS-2",
    label: "Pendente",
    time: "08:45",
  },
];

const DashboardActivities = () => (
  <section className="dashboard-activities">
    <div className="dashboard-section-heading dashboard-activities-header">
      <div className="dashboard-section-icon activity-heading-icon">
        <FileText size={15} />
      </div>
      <div>
        <h2>Feed institucional</h2>
        <p>Últimas movimentações registradas no sistema.</p>
      </div>
      <span className="dashboard-text-action">Ver todas →</span>
    </div>

    <div className="dashboard-activities-list">
      {activities.map((activity) => (
        <article className="dashboard-activity-row" key={activity.title}>
          <div className={"dashboard-activity-icon " + activity.tone}>{activity.icon}</div>
          <div className="dashboard-activity-copy">
            <strong>{activity.title}</strong>
            <span>{activity.detail}</span>
          </div>
          <span className={"dashboard-activity-tag " + activity.tone}>{activity.label}</span>
          <time>{activity.time}</time>
        </article>
      ))}
    </div>
  </section>
);

export default DashboardActivities;

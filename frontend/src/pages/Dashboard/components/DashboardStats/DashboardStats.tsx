import "./DashboardStats.css";
import { Activity, GraduationCap, School, Users } from "lucide-react";

const metrics = [
  {
    title: "Alunos",
    value: "1.245",
    note: "+12 este mês",
    icon: <GraduationCap size={17} />,
    tone: "violet",
    points: "0,24 12,21 24,22 36,15 48,18 61,11 74,13 88,5 100,7",
  },
  {
    title: "Professores",
    value: "82",
    note: "+2 este mês",
    icon: <Users size={17} />,
    tone: "purple",
    points: "0,24 12,22 24,23 36,17 48,20 61,14 74,15 88,8 100,5",
  },
  {
    title: "Turmas",
    value: "36",
    note: "Todas ativas",
    icon: <School size={17} />,
    tone: "violet",
    points: "0,24 12,23 24,17 36,19 48,13 61,14 74,9 88,11 100,5",
  },
  {
    title: "Frequência",
    value: "94%",
    note: "Excelente",
    icon: <Activity size={17} />,
    tone: "green",
    points: "0,22 12,19 24,22 36,15 48,17 61,10 74,12 88,4 100,7",
  },
];

const DashboardStats = () => (
  <section className="dashboard-stats">
    {metrics.map((metric) => (
      <article className={"dashboard-stat-card " + metric.tone} key={metric.title}>
        <div className="dashboard-stat-icon">{metric.icon}</div>
        <div className="dashboard-stat-copy">
          <span>{metric.title}</span>
          <strong>{metric.value}</strong>
          <small>{metric.note}</small>
        </div>
        <svg className="dashboard-stat-sparkline" viewBox="0 0 100 30" aria-hidden="true">
          <polyline points={metric.points} />
        </svg>
      </article>
    ))}
  </section>
);

export default DashboardStats;

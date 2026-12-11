import "./AttendanceStats.css";

import { Activity, AlertTriangle, CalendarDays, GraduationCap } from "lucide-react";

interface AttendanceStatsProps {
  stats: {
    totalStudents: number;
    averageFrequency: number;
    totalAbsences: number;
    studentsAtRisk: number;
  };
}

const AttendanceStats = ({ stats }: AttendanceStatsProps) => {
  const cards = [
    {
      title: "Frequência Média",
      value: `${stats.averageFrequency.toFixed(1)}%`,
      description: "Média geral filtrada",
      tone: "primary",
      icon: <Activity size={20} />,
      points: "0,20 14,17 28,19 42,11 56,14 70,7 84,9 100,2",
    },
    {
      title: "Total de Faltas",
      value: stats.totalAbsences.toLocaleString("pt-BR"),
      description: "Período selecionado",
      tone: "success",
      icon: <CalendarDays size={20} />,
      points: "0,20 14,18 28,21 42,12 56,15 70,8 84,10 100,3",
    },
    {
      title: "Alunos em Risco",
      value: stats.studentsAtRisk.toLocaleString("pt-BR"),
      description: "Abaixo de 75% de frequência",
      tone: "warning",
      icon: <AlertTriangle size={20} />,
      points: "0,20 14,18 28,18 42,11 56,13 70,6 84,8 100,2",
    },
    {
      title: "Total de Alunos",
      value: stats.totalStudents.toLocaleString("pt-BR"),
      description: "Registros nos filtros atuais",
      tone: "info",
      icon: <GraduationCap size={20} />,
      points: "0,20 14,17 28,19 42,12 56,14 70,7 84,9 100,2",
    },
  ];

  return (
    <section className="attendance-stats" aria-label="Indicadores de frequência">
      {cards.map((card) => (
        <article className={`attendance-stat-card ${card.tone}`} key={card.title}>
          <div className="attendance-stat-heading">
            <div className="attendance-stat-icon" aria-hidden="true">
              {card.icon}
            </div>
            <h2>{card.title}</h2>
          </div>
          <strong className="attendance-stat-value">{card.value}</strong>
          <p>{card.description}</p>
          <svg className="attendance-stat-sparkline" viewBox="0 0 100 24" aria-hidden="true">
            <polyline points={card.points} />
          </svg>
        </article>
      ))}
    </section>
  );
};

export default AttendanceStats;

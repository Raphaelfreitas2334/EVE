import "./GradesStats.css";

import { Activity, ArrowUpRight, Award, CheckCircle2, GraduationCap } from "lucide-react";

interface GradesStatsProps {
  stats: {
    totalStudents: number;
    averageGrade: number;
    approvedStudents: number;
    recoveryStudents: number;
    highestGrade: number;
  };
}

const GradesStats = ({ stats }: GradesStatsProps) => {
  const approvedPercentage = stats.totalStudents === 0
    ? 0
    : (stats.approvedStudents / stats.totalStudents) * 100;

  const cards = [
    {
      title: "Média Geral",
      value: stats.averageGrade.toFixed(1),
      description: "média dos alunos",
      icon: <Activity size={20} />,
      tone: "primary",
      trend: `+ ${stats.averageGrade.toFixed(1)}`,
      points: "0,25 15,21 28,22 43,15 56,17 70,10 83,12 100,3",
    },
    {
      title: "Alunos Aprovados",
      value: stats.approvedStudents.toLocaleString("pt-BR"),
      description: `${approvedPercentage.toFixed(1)}% dos alunos`,
      icon: <CheckCircle2 size={20} />,
      tone: "success",
      points: "0,24 14,21 28,22 43,14 56,17 70,9 84,11 100,3",
    },
    {
      title: "Em Recuperação",
      value: stats.recoveryStudents.toLocaleString("pt-BR"),
      description: `${stats.recoveryStudents} precisam de atenção`,
      icon: <Award size={20} />,
      tone: "warning",
      points: "0,25 14,22 28,23 43,15 56,18 70,11 84,12 100,4",
    },
    {
      title: "Maior Média",
      value: stats.highestGrade.toFixed(1),
      description: "Maior média encontrada",
      icon: <GraduationCap size={20} />,
      tone: "info",
      points: "0,24 14,22 28,23 43,15 56,17 70,10 84,11 100,3",
    },
  ];

  return (
    <section className="grades-stats" aria-label="Indicadores de notas">
      {cards.map((card) => (
        <article className={`grades-stat-card ${card.tone}`} key={card.title}>
          <div className="grades-stat-icon" aria-hidden="true">{card.icon}</div>
          <h2>{card.title}</h2>
          <strong className="grades-stat-value">{card.value}</strong>
          {card.trend && (
            <span className="grades-stat-trend">
              <ArrowUpRight size={14} />
              {card.trend}
            </span>
          )}
          <p>{card.description}</p>
          <svg className="grades-stat-sparkline" viewBox="0 0 100 28" aria-hidden="true">
            <polyline points={card.points} />
          </svg>
        </article>
      ))}
    </section>
  );
};

export default GradesStats;

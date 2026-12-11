import "./StudentStats.css";
import {
  ArrowRight,
  ArrowUp,
  CircleAlert,
  CircleCheck,
  GraduationCap,
  UserPlus,
} from "lucide-react";

interface StudentStatsProps {
  stats: {
    totalStudents: number;
    activeStudents: number;
    studentsInFollowUp: number;
    studentsAtRisk: number;
    newStudents: number;
    currentMonth: string;
  };
}

const StudentStats = ({ stats }: StudentStatsProps) => {
  const cards = [
    {
      title: "Alunos",
      value: stats.totalStudents,
      subtitle: "Total conforme os filtros",
      trend: "+20%",
      tone: "violet",
      icon: <GraduationCap size={26} />,
      points: "0,18 14,17 26,22 42,16 54,18 68,10 81,13 100,4",
      rising: true,
    },
    {
      title: "Ativos",
      value: stats.activeStudents,
      subtitle: stats.totalStudents > 0
        ? Math.round((stats.activeStudents / stats.totalStudents) * 100) + "% do total filtrado"
        : "Nenhum aluno encontrado",
      trend: "+33%",
      tone: "green",
      icon: <CircleCheck size={26} />,
      points: "0,22 13,20 27,24 41,15 55,18 69,10 84,13 100,4",
      rising: true,
    },
    {
      title: "Em acompanhamento",
      value: stats.studentsInFollowUp,
      subtitle: "Alunos que precisam de atenção",
      trend: "0%",
      tone: "amber",
      icon: <UserPlus size={26} />,
      points: "0,18 100,18",
      rising: false,
    },
    {
      title: "Em risco",
      value: stats.studentsAtRisk,
      subtitle: "Alunos classificados em risco",
      trend: "+100%",
      tone: "rose",
      icon: <CircleAlert size={26} />,
      points: "0,23 16,20 29,21 43,16 57,19 71,8 85,10 100,3",
      rising: true,
    },
    {
      title: "Novos",
      value: stats.newStudents,
      subtitle: "Matrículas em " + stats.currentMonth,
      trend: "0%",
      tone: "violet",
      icon: <UserPlus size={26} />,
      points: "0,18 100,18",
      rising: false,
    },
  ];

  return (
    <section className="student-stats">
      {cards.map((card) => {
        const TrendIcon = card.rising ? ArrowUp : ArrowRight;

        return (
          <article className={"student-stat-card " + card.tone} key={card.title}>
            <div className="student-stat-icon">{card.icon}</div>
            <h2>{card.title}</h2>
            <strong className="student-stat-value">{card.value.toLocaleString("pt-BR")}</strong>
            <p>{card.subtitle}</p>
            <div className="student-stat-trend">
              <span><TrendIcon size={14} /> {card.trend}</span>
              <svg viewBox="0 0 100 28" aria-hidden="true">
                <polyline points={card.points} />
              </svg>
            </div>
          </article>
        );
      })}
    </section>
  );
};

export default StudentStats;

import "./ClassesStats.css";
import {
  BookOpen,
  GraduationCap,
  UserCheck,
  Users,
} from "lucide-react";
import type { ClassModel } from "../../data/mockClasses";

interface ClassesStatsProps {
  classes: ClassModel[];
}

const ClassesStats = ({ classes }: ClassesStatsProps) => {
  const totalClasses = classes.length;
  const totalStudents = classes.reduce((total, item) => total + item.students, 0);
  const activeClasses = classes.filter((item) => item.status === "Ativa").length;
  const totalCourses = new Set(classes.map((item) => item.course)).size;

  const cards = [
    {
      title: "Turmas",
      value: totalClasses.toLocaleString("pt-BR"),
      description: "Total cadastradas",
      tone: "primary",
      icon: <GraduationCap size={20} />,
      points: "0,18 14,16 28,20 42,11 56,14 70,6 84,9 100,2",
    },
    {
      title: "Alunos",
      value: totalStudents.toLocaleString("pt-BR"),
      description: "Matriculados",
      tone: "success",
      icon: <Users size={20} />,
      points: "0,20 14,18 28,21 42,12 56,15 70,8 84,10 100,3",
    },
    {
      title: "Turmas Ativas",
      value: activeClasses.toLocaleString("pt-BR"),
      description: "Em andamento",
      tone: "info",
      icon: <UserCheck size={20} />,
      points: "0,20 14,17 28,19 42,12 56,14 70,7 84,9 100,2",
    },
    {
      title: "Cursos",
      value: totalCourses.toLocaleString("pt-BR"),
      description: "Disponíveis",
      tone: "warning",
      icon: <BookOpen size={20} />,
      points: "0,20 14,18 28,18 42,11 56,13 70,6 84,8 100,2",
    },
  ];

  return (
    <section className="classes-stats" aria-label="Indicadores das turmas">
      {cards.map((card) => (
        <article className={`classes-stat-card ${card.tone}`} key={card.title}>
          <div className="classes-stat-main">
            <div className="classes-stat-icon" aria-hidden="true">
              {card.icon}
            </div>
            <div className="classes-stat-copy">
              <h2>{card.title}</h2>
              <strong>{card.value}</strong>
            </div>
          </div>
          <p>{card.description}</p>
          <svg className="classes-stat-sparkline" viewBox="0 0 100 24" aria-hidden="true">
            <polyline points={card.points} />
          </svg>
        </article>
      ))}
    </section>
  );
};

export default ClassesStats;

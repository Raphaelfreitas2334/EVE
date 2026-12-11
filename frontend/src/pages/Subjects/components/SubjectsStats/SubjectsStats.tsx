import "./SubjectsStats.css";

import { BookOpen, Clock3, GraduationCap, Users } from "lucide-react";
import type { SubjectsModel } from "../../data/mockSubjects";

interface SubjectsStatsProps {
  subjects: SubjectsModel[];
}

const SubjectsStats = ({ subjects }: SubjectsStatsProps) => {
  const totalWorkload = subjects.reduce((total, subject) => total + subject.workload, 0);
  const totalTeachers = new Set(subjects.map((subject) => subject.teacher)).size;
  const totalCourses = new Set(subjects.map((subject) => subject.course)).size;
  const cards = [
    {
      title: "Disciplinas Cadastradas",
      value: subjects.length.toLocaleString("pt-BR"),
      description: "em relação ao mês passado",
      tone: "primary",
      icon: <BookOpen size={20} />,
      points: "0,20 14,17 28,19 42,11 56,14 70,7 84,9 100,2",
      trend: "+8%",
    },
    {
      title: "Carga Horária Total",
      value: `${totalWorkload.toLocaleString("pt-BR")} h`,
      description: "Distribuída em todos os cursos",
      tone: "info",
      icon: <Clock3 size={20} />,
      points: "0,20 14,18 28,21 42,12 56,15 70,8 84,10 100,3",
    },
    {
      title: "Professores Envolvidos",
      value: totalTeachers.toLocaleString("pt-BR"),
      description: "Ativos lecionando disciplinas",
      tone: "success",
      icon: <Users size={20} />,
      points: "0,20 14,17 28,19 42,12 56,14 70,7 84,9 100,2",
    },
    {
      title: "Cursos Atendidos",
      value: totalCourses.toLocaleString("pt-BR"),
      description: "Com disciplinas vinculadas",
      tone: "warning",
      icon: <GraduationCap size={20} />,
      points: "0,20 14,18 28,18 42,11 56,13 70,6 84,8 100,2",
    },
  ];

  return (
    <section className="subjects-stats" aria-label="Indicadores das disciplinas">
      {cards.map((card) => (
        <article className={`subjects-stat-card ${card.tone}`} key={card.title}>
          <div className="subjects-stat-main">
            <div className="subjects-stat-icon" aria-hidden="true">
              {card.icon}
            </div>
            <div className="subjects-stat-copy">
              <h2>{card.title}</h2>
              <strong>{card.value}</strong>
            </div>
          </div>
          <p>
            {card.trend && <strong>{card.trend}</strong>}
            {card.description}
          </p>
          <svg className="subjects-stat-sparkline" viewBox="0 0 100 24" aria-hidden="true">
            <polyline points={card.points} />
          </svg>
        </article>
      ))}
    </section>
  );
};

export default SubjectsStats;

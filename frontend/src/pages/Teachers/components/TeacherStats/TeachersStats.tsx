import "./TeachersStats.css";
import {
  CalendarClock,
  CircleCheck,
  Clock3,
  GraduationCap,
  UserPlus,
} from "lucide-react";

interface TeacherStatsItem {
  status: string;
  workload?: string | number;
  admissionDate?: string;
}

interface TeachersStatsProps {
  teachers: TeacherStatsItem[];
}

const TeachersStats = ({ teachers }: TeachersStatsProps) => {
  const totalTeachers = teachers.length;
  const activeTeachers = teachers.filter((teacher) => teacher.status === "Ativo").length;
  const onLeaveTeachers = teachers.filter(
    (teacher) => teacher.status === "Licença" || teacher.status === "Afastado",
  ).length;

  const workloads = teachers
    .map((teacher) =>
      Number(
        String(teacher.workload ?? "")
          .replace(",", ".")
          .replace(/[^\d.-]/g, ""),
      ),
    )
    .filter((workload) => Number.isFinite(workload) && workload > 0);

  const averageWorkload = workloads.length
    ? workloads.reduce((total, workload) => total + workload, 0) / workloads.length
    : 0;
  const formattedAverageWorkload = Number.isInteger(averageWorkload)
    ? averageWorkload.toString()
    : averageWorkload.toFixed(1).replace(".", ",");

  const now = new Date();
  const newThisMonth = teachers.filter((teacher) => {
    if (!teacher.admissionDate) return false;

    const admissionDate = new Date(
      teacher.admissionDate.length === 10
        ? `${teacher.admissionDate}T00:00:00`
        : teacher.admissionDate,
    );

    return (
      !Number.isNaN(admissionDate.getTime()) &&
      admissionDate.getMonth() === now.getMonth() &&
      admissionDate.getFullYear() === now.getFullYear()
    );
  }).length;

  const activePercentage = totalTeachers
    ? Math.round((activeTeachers / totalTeachers) * 100)
    : 0;
  const monthName = now.toLocaleDateString("pt-BR", { month: "long" });

  const cards = [
    {
      title: "Professores",
      value: totalTeachers.toLocaleString("pt-BR"),
      description: "Total de professores cadastrados",
      tone: "primary",
      icon: <GraduationCap size={19} />,
      points: "0,17 14,16 28,19 42,13 56,15 70,8 84,10 100,3",
    },
    {
      title: "Ativos",
      value: activeTeachers.toLocaleString("pt-BR"),
      description: `${activePercentage}% do quadro docente`,
      tone: "success",
      icon: <CircleCheck size={19} />,
      points: "0,19 14,17 28,20 42,11 56,14 70,7 84,10 100,2",
    },
    {
      title: "Em licença",
      value: onLeaveTeachers.toLocaleString("pt-BR"),
      description: "Licença médica e afastamentos",
      tone: "warning",
      icon: <CalendarClock size={19} />,
      points: "0,18 14,16 28,17 42,12 56,14 70,7 84,9 100,3",
    },
    {
      title: "Carga horária média",
      value: `${formattedAverageWorkload}h`,
      description: "Média semanal",
      tone: "info",
      icon: <Clock3 size={19} />,
      points: "0,18 14,15 28,17 42,10 56,13 70,6 84,8 100,2",
    },
    {
      title: "Novos este mês",
      value: newThisMonth.toLocaleString("pt-BR"),
      description: "Admitidos em " + monthName,
      tone: "primary",
      icon: <UserPlus size={19} />,
      points: "0,17 100,17",
    },
  ];

  return (
    <section className="teachers-stats" aria-label="Indicadores de professores">
      {cards.map((card) => (
        <article className={`teacher-stat-card ${card.tone}`} key={card.title}>
          <div className="teacher-stat-main">
            <div className="teacher-stat-icon" aria-hidden="true">
              {card.icon}
            </div>
            <div className="teacher-stat-copy">
              <h2>{card.title}</h2>
              <strong>{card.value}</strong>
            </div>
          </div>
          <p>{card.description}</p>
          <svg className="teacher-stat-sparkline" viewBox="0 0 100 24" aria-hidden="true">
            <polyline points={card.points} />
          </svg>
        </article>
      ))}
    </section>
  );
};

export default TeachersStats;

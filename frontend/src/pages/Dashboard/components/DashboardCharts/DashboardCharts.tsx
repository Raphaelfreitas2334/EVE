import EveChartCard from "../../../../components/UI/ChartCard/EveChartCard";
import "./DashboardCharts.css";
import {
  Activity,
  ChartNoAxesCombined,
  GraduationCap,
  PieChart,
} from "lucide-react";
import EnrollmentChart from "./charts/EnrollmentChart/EnrollmentChart";
import FrequencyChart from "./charts/FrequencyChart/FrequencyChart";
import PerformanceChart from "./charts/PerformanceChart/PerformanceChart";
import StudentsChart from "./charts/StudentsChart/StudentsChart";

const DashboardCharts = () => (
  <section className="dashboard-charts">
    <EveChartCard
      title="Matrículas"
      subtitle="Últimos 12 meses"
      icon={<ChartNoAxesCombined size={13} />}
    >
      <EnrollmentChart />
    </EveChartCard>

    <EveChartCard
      title="Frequência"
      subtitle="Por turma"
      icon={<Activity size={13} />}
    >
      <FrequencyChart />
    </EveChartCard>

    <EveChartCard
      title="Alunos por curso"
      subtitle="Distribuição"
      icon={<PieChart size={13} />}
    >
      <StudentsChart />
    </EveChartCard>

    <EveChartCard
      title="Desempenho geral"
      subtitle="Comparativo das disciplinas"
      icon={<GraduationCap size={13} />}
    >
      <PerformanceChart />
    </EveChartCard>
  </section>
);

export default DashboardCharts;

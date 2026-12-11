import "./DashboardInsights.css";
import EveCard from "../../../../components/UI/Card";
import eveRobot from "../../../../assets/Adesivo 3D da Robô EVE.png";
import {
  BrainCircuit,
  TriangleAlert,
  TrendingUp,
  TrendingDown,
  Trophy,
} from "lucide-react";

const insights = [
  {
    icon: <TriangleAlert size={12} />,
    text: "3 alunos apresentam alto risco de evasão.",
    tone: "rose",
  },
  {
    icon: <TrendingUp size={12} />,
    text: "As matrículas cresceram 12% este mês.",
    tone: "green",
  },
  {
    icon: <TrendingDown size={12} />,
    text: "A turma DS-2 caiu 8% em frequência.",
    tone: "amber",
  },
  {
    icon: <Trophy size={12} />,
    text: "A turma ADS-1 possui a maior média geral.",
    tone: "violet",
  },
];

const DashboardInsights = () => (
  <EveCard className="dashboard-ai-summary">
    <div className="dashboard-ai-robot-wrap" aria-hidden="true">
      <div className="dashboard-ai-robot-ring" />
      <img src={eveRobot} alt="" className="dashboard-ai-robot" />
    </div>

    <div className="dashboard-ai-intro">
      <div className="dashboard-ai-heading">
        <BrainCircuit size={16} />
        <h2>Resumo executivo da IA</h2>
      </div>
      <p>Análise inteligente dos principais indicadores da instituição.</p>
      <span className="dashboard-ai-status">Insights demonstrativos</span>
    </div>

    <div className="dashboard-ai-findings">
      {insights.map((insight) => (
        <div className={"dashboard-ai-finding " + insight.tone} key={insight.text}>
          {insight.icon}
          <span>{insight.text}</span>
        </div>
      ))}
    </div>
  </EveCard>
);

export default DashboardInsights;

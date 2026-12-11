import "./IntelligenceCenter.css";
import EveCard from "../../../../components/UI/Card";
import {
  BrainCircuit,
  TriangleAlert,
  TrendingUp,
  School,
} from "lucide-react";

const insights = [
  {
    icon: <TriangleAlert size={15} />,
    title: "Alunos em risco",
    description: "3 alunos apresentam alto risco de evasão.",
    action: "Abrir lista",
    type: "danger",
  },
  {
    icon: <TrendingUp size={15} />,
    title: "Matrículas",
    description: "As matrículas cresceram 12% este mês.",
    action: "Ver relatório",
    type: "success",
  },
  {
    icon: <School size={15} />,
    title: "Frequência",
    description: "A turma DS-2 caiu 8% na última semana.",
    action: "Abrir turma",
    type: "warning",
  },
];

const IntelligenceCenter = () => (
  <section className="intelligence-center">
    <div className="dashboard-section-heading intelligence-title">
      <div className="dashboard-section-icon intelligence-heading-icon">
        <BrainCircuit size={15} />
      </div>
      <div>
        <h2>Centro de inteligência</h2>
        <p>Informações importantes para hoje.</p>
      </div>
    </div>

    <div className="intelligence-grid">
      {insights.map((item) => (
        <EveCard className={"intelligence-card " + item.type} key={item.title}>
          <div className={"insight-icon " + item.type}>{item.icon}</div>
          <div className="intelligence-card-copy">
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <span className="insight-button">
              {item.action} →
            </span>
          </div>
        </EveCard>
      ))}
    </div>
  </section>
);

export default IntelligenceCenter;

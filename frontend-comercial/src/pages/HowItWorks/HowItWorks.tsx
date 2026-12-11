
import {
  ArrowRight,
  Check,
  ClipboardCheck,
  Database,
  GraduationCap,
  BrainCircuit,
  ChartNoAxesCombined,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./../MarketingPages.css";

const steps = [
  {
    number: "01",
    icon: ClipboardCheck,
    title: "Configure sua instituição",
    description:
      "Comece organizando as informações institucionais e preparando a estrutura de usuários e permissões.",
    details: [
      "Informações da instituição",
      "Usuários e perfis de acesso",
      "Configurações iniciais",
    ],
  },
  {
    number: "02",
    icon: Database,
    title: "Organize suas informações",
    description:
      "Estruture os dados acadêmicos e mantenha os principais registros conectados.",
    details: [
      "Alunos e professores",
      "Turmas e disciplinas",
      "Informações acadêmicas",
    ],
  },
  {
    number: "03",
    icon: GraduationCap,
    title: "Acompanhe a rotina escolar",
    description:
      "Utilize os recursos acadêmicos para acompanhar atividades, frequência e resultados.",
    details: [
      "Controle de frequência",
      "Registro de notas",
      "Histórico dos estudantes",
    ],
  },
  {
    number: "04",
    icon: ChartNoAxesCombined,
    title: "Transforme dados em decisões",
    description:
      "Explore indicadores e utilize os recursos de inteligência para compreender os resultados.",
    details: [
      "Dashboard institucional",
      "Relatórios e indicadores",
      "EVE AI",
    ],
  },
];

export default function HowItWorks() {
  return (
    <main className="marketing-page">
      <section className="marketing-hero">
        <div className="marketing-container">
          <span className="marketing-eyebrow">
            <Sparkles size={15} /> COMO FUNCIONA
          </span>

          <h1>
            Da organização
            <br />
            <span>à decisão inteligente.</span>
          </h1>

          <p>
            O EVE conecta os principais processos da gestão escolar em
            uma jornada organizada, integrada e orientada por informações.
          </p>

          <div className="marketing-actions">
            <Link to="/demo" className="marketing-button">
              Ver demonstração <ArrowRight size={18} />
            </Link>
            <Link to="/funcionalidades" className="marketing-button-secondary">
              Conhecer recursos
            </Link>
          </div>
        </div>
      </section>

      <section className="marketing-section">
        <div className="marketing-container">
          <div className="marketing-section-heading">
            <span className="marketing-eyebrow">SUA JORNADA COM O EVE</span>
            <h2>
              Quatro etapas.
              <span> Uma experiência integrada.</span>
            </h2>
            <p>
              Uma visão geral de como a instituição pode organizar seus
              processos e utilizar as informações no dia a dia.
            </p>
          </div>

          <div className="marketing-timeline">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <article className="marketing-timeline-card" key={step.number}>
                  <div className="marketing-timeline-number">
                    {step.number}
                  </div>

                  <div className="marketing-icon-box">
                    <Icon size={25} />
                  </div>

                  <h3>{step.title}</h3>
                  <p>{step.description}</p>

                  <ul>
                    {step.details.map((detail) => (
                      <li key={detail}>
                        <Check size={15} /> {detail}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="marketing-highlight-section">
        <div className="marketing-container marketing-highlight">
          <div>
            <span className="marketing-eyebrow">INFORMAÇÃO CONECTADA</span>
            <h2>
              Uma visão mais clara
              <span> da sua instituição.</span>
            </h2>
            <p>
              Com as informações organizadas, fica mais simples acompanhar
              os processos acadêmicos e compreender os indicadores.
            </p>
            <Link to="/funcionalidades" className="marketing-inline-link">
              Explorar funcionalidades <ArrowRight size={17} />
            </Link>
          </div>

          <div className="marketing-highlight-visual">
            <div className="marketing-orbit">
              <BrainCircuit size={76} />
            </div>
            <strong>EVE AI</strong>
            <span>Inteligência para gestão educacional</span>
          </div>
        </div>
      </section>

      <section className="marketing-bottom-cta">
        <div className="marketing-container">
          <ShieldCheck size={30} />
          <h2>
            Conheça uma nova forma
            <span> de acompanhar sua gestão.</span>
          </h2>
          <p>Explore a demonstração da plataforma EVE.</p>
          <Link to="/demo" className="marketing-button">
            Explorar EVE <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}


import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  CalendarCheck,
  ChartNoAxesCombined,
  Check,
  GraduationCap,
  BookOpen,
  ShieldCheck,
  Settings,
  UsersRound,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./../MarketingPages.css";

const modules = [
  {
    icon: GraduationCap,
    category: "GESTÃO ACADÊMICA",
    title: "Gestão de alunos",
    description:
      "Centralize os dados dos estudantes, acompanhe históricos e organize as informações acadêmicas em um único ambiente.",
    features: [
      "Cadastro e acompanhamento individual",
      "Histórico acadêmico",
      "Organização de matrículas",
      "Consulta de informações",
    ],
  },
  {
    icon: UsersRound,
    category: "GESTÃO ACADÊMICA",
    title: "Gestão de professores",
    description:
      "Organize os profissionais da instituição e mantenha os vínculos acadêmicos centralizados.",
    features: [
      "Cadastro de professores",
      "Vínculos com disciplinas",
      "Organização de turmas",
      "Consulta de informações docentes",
    ],
  },
  {
    icon: BookOpen,
    category: "GESTÃO ACADÊMICA",
    title: "Turmas e disciplinas",
    description:
      "Estruture a organização acadêmica da instituição e conecte alunos, professores e disciplinas.",
    features: [
      "Gerenciamento de turmas",
      "Cadastro de disciplinas",
      "Relacionamento acadêmico",
      "Organização curricular",
    ],
  },
  {
    icon: CalendarCheck,
    category: "ACOMPANHAMENTO",
    title: "Controle de frequência",
    description:
      "Acompanhe a presença dos estudantes, consulte registros e identifique situações que merecem atenção.",
    features: [
      "Registro de presenças",
      "Histórico de frequência",
      "Indicadores de faltas",
      "Acompanhamento dos estudantes",
    ],
  },
  {
    icon: ChartNoAxesCombined,
    category: "INTELIGÊNCIA",
    title: "Notas e indicadores",
    description:
      "Organize os resultados acadêmicos e transforme os registros em informações que ajudam na tomada de decisão.",
    features: [
      "Registro de notas",
      "Acompanhamento de médias",
      "Indicadores acadêmicos",
      "Visualização de desempenho",
    ],
  },
  {
    icon: BrainCircuit,
    category: "INTELIGÊNCIA ARTIFICIAL",
    title: "EVE AI",
    description:
      "Uma experiência de inteligência artificial para explorar informações e compreender melhor os dados da instituição.",
    features: [
      "Consultas em linguagem natural",
      "Interpretação de indicadores",
      "Apoio à análise acadêmica",
      "Insights sobre informações escolares",
    ],
  },
];

const benefits = [
  "Informações centralizadas",
  "Processos mais organizados",
  "Acompanhamento acadêmico",
  "Indicadores para decisões",
];

export default function Features() {
  return (
    <main className="marketing-page">
      <section className="marketing-hero">
        <div className="marketing-container">
          <span className="marketing-eyebrow">
            <Sparkles size={15} /> FUNCIONALIDADES E RECURSOS
          </span>

          <h1>
            Tudo conectado.
            <br />
            <span>Uma gestão mais inteligente.</span>
          </h1>

          <p>
            Conheça os recursos do EVE e descubra como organizar as
            informações da sua instituição em uma única plataforma.
          </p>

          <div className="marketing-actions">
            <Link to="/precos" className="marketing-button">
              Conhecer os planos <ArrowRight size={18} />
            </Link>
            <Link to="/demo" className="marketing-button-secondary">
              Explorar demonstração <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="marketing-section">
        <div className="marketing-container">
          <div className="marketing-section-heading">
            <span className="marketing-eyebrow">ECOSSISTEMA EVE</span>
            <h2>
              Recursos que trabalham
              <span> em conjunto.</span>
            </h2>
            <p>
              Cada módulo participa de uma experiência integrada de
              organização e acompanhamento da gestão escolar.
            </p>
          </div>

          <div className="marketing-feature-grid">
            {modules.map((module) => {
              const Icon = module.icon;

              return (
                <article className="marketing-feature-card" key={module.title}>
                  <div className="marketing-icon-box">
                    <Icon size={25} />
                  </div>

                  <span className="marketing-card-category">
                    {module.category}
                  </span>

                  <h3>{module.title}</h3>
                  <p>{module.description}</p>

                  <ul>
                    {module.features.map((feature) => (
                      <li key={feature}>
                        <Check size={15} />
                        {feature}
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
            <span className="marketing-eyebrow">
              GESTÃO ESCOLAR INTEGRADA
            </span>
            <h2>
              Mais organização.
              <br />
              <span>Mais visão da instituição.</span>
            </h2>
            <p>
              O EVE conecta diferentes áreas da gestão acadêmica para
              facilitar o acompanhamento das informações.
            </p>

            <ul className="marketing-benefit-list">
              {benefits.map((benefit) => (
                <li key={benefit}>
                  <Check size={17} /> {benefit}
                </li>
              ))}
            </ul>
          </div>

          <div className="marketing-highlight-visual">
            <div className="marketing-orbit">
              <BrainCircuit size={76} />
            </div>
            <strong>EVE</strong>
            <span>Educational Vision Ecosystem</span>
          </div>
        </div>
      </section>

      <section className="marketing-bottom-cta">
        <div className="marketing-container">
          <Settings size={30} />
          <h2>
            Descubra o que o EVE pode
            <span> fazer pela sua instituição.</span>
          </h2>
          <p>
            Explore a plataforma e encontre a configuração adequada para
            sua realidade.
          </p>
          <Link to="/precos" className="marketing-button">
            Encontrar meu plano <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}

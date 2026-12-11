
import { useState } from "react";
import {
  ArrowRight,
  BrainCircuit,
  CalendarCheck,
  ChartNoAxesCombined,
  GraduationCap,
  UsersRound,
  BookOpen,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./../MarketingPages.css";

type DemoView = "geral" | "academico" | "indicadores";

const views = [
  { id: "geral", label: "Visão geral" },
  { id: "academico", label: "Acadêmico" },
  { id: "indicadores", label: "Indicadores" },
] as const;

const bars = [45, 60, 48, 76, 65, 88, 72, 95, 79, 85, 68, 91];

export default function Demo() {
  const [activeView, setActiveView] = useState<DemoView>("geral");

  const isAcademic = activeView === "academico";
  const isIndicators = activeView === "indicadores";

  const stats = isAcademic
    ? [
        { label: "Turmas", value: "36", icon: BookOpen },
        { label: "Professores", value: "82", icon: UsersRound },
        { label: "Alunos", value: "1.245", icon: GraduationCap },
        { label: "Frequência", value: "94%", icon: CalendarCheck },
      ]
    : isIndicators
      ? [
          { label: "Média geral", value: "8,2", icon: ChartNoAxesCombined },
          { label: "Frequência", value: "94%", icon: CalendarCheck },
          { label: "Turmas", value: "36", icon: BookOpen },
          { label: "Alunos", value: "1.245", icon: GraduationCap },
        ]
      : [
          { label: "Alunos", value: "1.245", icon: GraduationCap },
          { label: "Professores", value: "82", icon: UsersRound },
          { label: "Turmas", value: "36", icon: BookOpen },
          { label: "Frequência", value: "94%", icon: CalendarCheck },
        ];

  const chartTitle = isAcademic
    ? "Acompanhamento acadêmico"
    : isIndicators
      ? "Evolução dos indicadores"
      : "Visão institucional";

  return (
    <main className="marketing-page">
      <section className="marketing-hero demo-hero">
        <div className="marketing-container">
          <span className="marketing-eyebrow">
            <Sparkles size={15} /> DEMONSTRAÇÃO DO EVE
          </span>

          <h1>
            Conheça o EVE
            <br />
            <span>na prática.</span>
          </h1>

          <p>
            Explore uma prévia ilustrativa da experiência de gestão
            acadêmica, acompanhamento e inteligência do EVE.
          </p>

          <a href="#demo-dashboard" className="marketing-button">
            Explorar demonstração <ArrowRight size={18} />
          </a>
        </div>
      </section>

      <section className="marketing-section" id="demo-dashboard">
        <div className="marketing-container">
          <div className="marketing-section-heading">
            <span className="marketing-eyebrow">AMBIENTE ILUSTRATIVO</span>
            <h2>
              Uma plataforma.
              <span> Diferentes visões.</span>
            </h2>
            <p>
              Alterne entre as visões para conhecer alguns exemplos de
              informações que podem ser organizadas no EVE.
            </p>
          </div>

          <div className="demo-window">
            <aside className="demo-sidebar">
              <div className="demo-brand">
                <BrainCircuit size={24} />
                <strong>EVE</strong>
              </div>

              <span className="demo-sidebar-label">MENU PRINCIPAL</span>

              {views.map((view) => (
                <button
                  type="button"
                  key={view.id}
                  className={
                    activeView === view.id
                      ? "demo-nav-item active"
                      : "demo-nav-item"
                  }
                  onClick={() => setActiveView(view.id)}
                >
                  {view.label}
                </button>
              ))}

              <div className="demo-sidebar-footer">
                <Sparkles size={17} />
                Ambiente demonstrativo
              </div>
            </aside>

            <div className="demo-main">
              <div className="demo-topbar">
                <div>
                  <span>PAINEL INSTITUCIONAL</span>
                  <h3>
                    {isAcademic
                      ? "Gestão acadêmica"
                      : isIndicators
                        ? "Indicadores"
                        : "Dashboard"}
                  </h3>
                </div>

                <div className="demo-avatar">E</div>
              </div>

              <div className="demo-tabs">
                {views.map((view) => (
                  <button
                    type="button"
                    key={view.id}
                    className={
                      activeView === view.id
                        ? "demo-tab active"
                        : "demo-tab"
                    }
                    onClick={() => setActiveView(view.id)}
                  >
                    {view.label}
                  </button>
                ))}
              </div>

              <div className="demo-stats-grid">
                {stats.map((stat) => {
                  const Icon = stat.icon;

                  return (
                    <article className="demo-stat-card" key={stat.label}>
                      <Icon size={21} />
                      <span>{stat.label}</span>
                      <strong>{stat.value}</strong>
                    </article>
                  );
                })}
              </div>

              <div className="demo-chart-card">
                <div className="demo-chart-heading">
                  <div>
                    <strong>{chartTitle}</strong>
                    <span>Dados ilustrativos para demonstração</span>
                  </div>
                  <TrendingUp size={21} />
                </div>

                <div className="demo-bars">
                  {bars.map((height, index) => (
                    <div className="demo-bar-column" key={index}>
                      <span style={{ height: `${height}%` }} />
                      <small>
                        {[
                          "Jan", "Fev", "Mar", "Abr",
                          "Mai", "Jun", "Jul", "Ago",
                          "Set", "Out", "Nov", "Dez",
                        ][index]}
                      </small>
                    </div>
                  ))}
                </div>
              </div>

              <div className="demo-ai-card">
                <BrainCircuit size={22} />
                <div>
                  <strong>Inteligência EVE</strong>
                  <span>
                    Explore informações da instituição com linguagem natural.
                  </span>
                </div>
              </div>
            </div>
          </div>

          <p className="demo-disclaimer">
            Esta é uma representação visual demonstrativa. Os dados,
            indicadores e gráficos não representam uma instituição real.
          </p>
        </div>
      </section>

      <section className="marketing-bottom-cta">
        <div className="marketing-container">
          <GraduationCap size={30} />
          <h2>
            Gostou do que viu?
            <span> Conheça as possibilidades do EVE.</span>
          </h2>
          <p>Encontre o plano adequado para sua instituição.</p>
          <Link to="/precos" className="marketing-button">
            Conhecer os planos <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}

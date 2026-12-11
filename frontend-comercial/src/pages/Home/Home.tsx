
import type { LucideIcon } from "lucide-react";

import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  GraduationCap,
  UsersRound,
  CalendarCheck,
  ChartNoAxesCombined,
  BookOpen,
  ShieldCheck,
  Sparkles,
  Check,
} from "lucide-react";

import "./Home.css";

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: GraduationCap,
    title: "Gestão de alunos",
    description:
      "Centralize informações, matrículas e acompanhamento individual dos estudantes.",
  },
  {
    icon: UsersRound,
    title: "Gestão de professores",
    description:
      "Organize o corpo docente, disciplinas, vínculos e cargas horárias.",
  },
  {
    icon: CalendarCheck,
    title: "Controle de frequência",
    description:
      "Acompanhe presenças, faltas e identifique alunos que precisam de atenção.",
  },
  {
    icon: BookOpen,
    title: "Gestão acadêmica",
    description:
      "Gerencie turmas, disciplinas, notas e evolução do desempenho escolar.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Relatórios inteligentes",
    description:
      "Transforme informações escolares em indicadores visuais e análises.",
  },
  {
    icon: BrainCircuit,
    title: "Inteligência artificial",
    description:
      "Explore indicadores acadêmicos por meio de consultas em linguagem natural.",
  },
];

const steps = [
  {
    number: "01",
    title: "Configure sua instituição",
    description:
      "Organize os dados institucionais, usuários e permissões de acesso.",
  },
  {
    number: "02",
    title: "Centralize sua gestão",
    description:
      "Gerencie alunos, professores, turmas, disciplinas, notas e frequência.",
  },
  {
    number: "03",
    title: "Tome decisões melhores",
    description:
      "Utilize relatórios e indicadores para compreender a realidade escolar.",
  },
];

function DashboardPreview() {
  const bars = [42, 60, 49, 75, 65, 91, 72];

  return (
    <div className="dashboard-preview">
      <div className="preview-glow" />

      <div className="preview-window">
        <div className="preview-top">
          <div className="preview-brand">
            <BrainCircuit size={19} />
            EVE
          </div>

          <span>Visão geral da instituição</span>

          <div className="preview-dots">
            <i />
            <i />
            <i />
          </div>
        </div>

        <div className="preview-content">

          <div className="preview-welcome">
            <div>
              <span>PAINEL INSTITUCIONAL</span>
              <h3>Dashboard</h3>
              <p>Acompanhe sua instituição.</p>
            </div>

            <div className="preview-icon">
              <ChartNoAxesCombined size={25} />
            </div>
          </div>

          <div className="preview-stats">
            {[
              { label: "Alunos", value: "1.245", icon: GraduationCap },
              { label: "Professores", value: "82", icon: UsersRound },
              { label: "Turmas", value: "36", icon: BookOpen },
              { label: "Frequência", value: "94%", icon: CalendarCheck },
            ].map((stat) => (
              <div className="preview-stat" key={stat.label}>
                <stat.icon size={17} />
                <span>{stat.label}</span>
                <strong>{stat.value}</strong>
              </div>
            ))}
          </div>

          <div className="preview-chart">
            <div className="chart-heading">
              <div>
                <strong>Evolução institucional</strong>
                <span>Indicadores acadêmicos</span>
              </div>
              <span className="chart-period">Últimos meses</span>
            </div>

            <div className="chart-bars">
              {bars.map((height, index) => (
                <div
                  className="chart-bar"
                  key={index}
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
          </div>

          <div className="preview-footer">
            <ShieldCheck size={16} />
            <span>Gestão integrada em um só lugar</span>
            <Sparkles size={16} />
          </div>
        </div>
      </div>

      <div className="floating-insight">
        <div className="floating-icon">
          <BrainCircuit size={21} />
        </div>
        <div>
          <strong>Inteligência EVE</strong>
          <span>Informações que ajudam a decidir.</span>
        </div>
        <span className="online-dot" />
      </div>

      <span className="preview-caption">
        Prévia ilustrativa da plataforma
      </span>
    </div>
  );
}

export default function Home() {
  const erpUrl =
    import.meta.env.VITE_ERP_URL || "http://localhost:5173";

  return (
    <main id="inicio">

      {/* HERO */}
      <section className="hero-section" id="plataforma">

        <div className="hero-background-glow" />

        <svg
          className="hero-wave"
          viewBox="0 0 1200 350"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M-50 260 C200 30 330 70 490 190 S770 320 930 120 S1150 20 1300 100"
          />
          <path
            d="M-50 280 C200 50 330 90 490 210 S770 340 930 140 S1150 40 1300 120"
          />
          <path
            d="M-50 300 C200 70 330 110 490 230 S770 360 930 160 S1150 60 1300 140"
          />
        </svg>

        <div className="hero-container">

          <div className="hero-content">

            <div className="hero-badge">
              <Sparkles size={16} />
              Plataforma inteligente para gestão escolar
            </div>

            <h1>
              Sua escola mais conectada.
              <br />
              Suas decisões mais{" "}
              <span>inteligentes.</span>
            </h1>

            <p className="hero-description">
              Uma nova forma de acompanhar a gestão escolar.
              Centralize informações, compreenda indicadores
              e transforme dados educacionais em decisões melhores.
            </p>

            <div className="hero-actions">
              <a href="#funcionalidades" className="button-primary">
                Conhecer a plataforma
                <ArrowRight size={19} />
              </a>

              <a href="#como-funciona" className="button-secondary">
                Como funciona
              </a>
            </div>

            <div className="hero-trust">
              <div>
                <ShieldCheck size={18} />
                Gestão centralizada
              </div>

              <div>
                <BrainCircuit size={18} />
                Inteligência artificial
              </div>
            </div>

          </div>

          <DashboardPreview />

        </div>
      </section>

      {/* FUNCIONALIDADES */}
      <section className="features-section section-container" id="funcionalidades">

        <div className="section-heading">
          <span className="section-eyebrow">PLATAFORMA COMPLETA</span>

          <h2>
            Tudo o que sua instituição precisa.
            <span> Em um só lugar.</span>
          </h2>

          <p>
            Integre os principais processos da gestão escolar
            em uma plataforma desenvolvida para conectar informações.
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article className="feature-card" key={feature.title}>
                <div className="feature-icon">
                  <Icon size={24} />
                </div>

                <h3>{feature.title}</h3>
                <p>{feature.description}</p>

                <ArrowUpRight className="feature-arrow" size={19} />
              </article>
            );
          })}
        </div>

      </section>

      {/* COMO FUNCIONA */}
      <section className="how-section" id="como-funciona">
        <div className="section-container">

          <div className="section-heading">
            <span className="section-eyebrow">SIMPLES E INTEGRADO</span>

            <h2>
              Da organização à decisão.
              <span> Tudo conectado.</span>
            </h2>

            <p>
              Uma experiência centralizada para acompanhar
              os processos e indicadores da instituição.
            </p>
          </div>

          <div className="steps-grid">
            {steps.map((step) => (
              <article className="step-card" key={step.number}>
                <span className="step-number">{step.number}</span>
                <div className="step-line" />

                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* INTELIGÊNCIA */}
      <section className="intelligence-section section-container">
        <div className="intelligence-card">

          <div className="intelligence-content">
            <span className="section-eyebrow">
              INTELIGÊNCIA ACADÊMICA
            </span>

            <h2>
              Dados que fazem sentido.
              <span> Decisões que fazem diferença.</span>
            </h2>

            <p>
              Explore indicadores acadêmicos, acompanhe tendências
              e obtenha novas perspectivas sobre a instituição
              com o assistente inteligente EVE AI.
            </p>

            <a href={erpUrl} target="_blank" rel="noreferrer">
              Conheça o EVE AI
              <ArrowRight size={18} />
            </a>
          </div>

          <div className="intelligence-visual">
            <div className="ai-orbit">
              <div className="ai-orbit-inner">
                <BrainCircuit size={68} />
              </div>
            </div>
            <span>EVE AI</span>
            <small>Inteligência para a gestão educacional</small>
          </div>

        </div>
      </section>

      {/* PLANOS */}
      <section className="plans-section section-container" id="planos">

        <div className="section-heading">
          <span className="section-eyebrow">PLANOS E CONTRATAÇÃO</span>

          <h2>
            Uma solução que acompanha
            <span> sua instituição.</span>
          </h2>

          <p>
            Conheça as possibilidades de contratação
            e encontre a configuração adequada para sua realidade.
          </p>
        </div>

        <div className="plans-card">
          <div className="plans-icon">
            <GraduationCap size={30} />
          </div>

          <div>
            <h3>Vamos encontrar o EVE ideal para sua instituição?</h3>
            <p>
              Converse com nossa equipe e conheça as opções
              de contratação e implantação.
            </p>
          </div>

          <a href="#contato" className="button-primary">
            Consultar planos
            <ArrowRight size={18} />
          </a>
        </div>

      </section>

      {/* CTA */}
      <section className="final-cta section-container" id="contato">
        <div className="final-cta-content">
          <Sparkles size={27} />

          <h2>
            Sua instituição está pronta
            <br />
            para evoluir?
          </h2>

          <p>
            Descubra como o EVE pode transformar
            a maneira como sua instituição acompanha
            e gerencia suas informações.
          </p>

          <a href="mailto:contato@eve.edu.br" className="button-primary">
            Fale com nossa equipe
            <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="commercial-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <BrainCircuit size={24} />
            <strong>EVE</strong>
            <span>Educational Vision Ecosystem</span>
          </div>

          <p>
            Transformando dados escolares em decisões inteligentes.
          </p>

          <span className="footer-copy">
            © {new Date().getFullYear()} EVE. Todos os direitos reservados.
          </span>
        </div>
      </footer>

    </main>
  );
}

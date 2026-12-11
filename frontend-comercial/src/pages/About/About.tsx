
import {
  ArrowRight,
  BrainCircuit,
  Eye,
  Lightbulb,
  ShieldCheck,
  Sparkles,
  Target,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./../MarketingPages.css";

const principles = [
  {
    icon: Target,
    title: "Organização",
    description:
      "Facilitar a centralização das informações e a organização dos processos escolares.",
  },
  {
    icon: Eye,
    title: "Visibilidade",
    description:
      "Ajudar instituições a compreender seus dados e acompanhar seus indicadores.",
  },
  {
    icon: Lightbulb,
    title: "Inteligência",
    description:
      "Aproximar a tecnologia e a análise de dados das decisões educacionais.",
  },
  {
    icon: ShieldCheck,
    title: "Responsabilidade",
    description:
      "Valorizar o uso adequado das informações e o controle de acesso aos dados.",
  },
];

export default function About() {
  return (
    <main className="marketing-page">
      <section className="marketing-hero">
        <div className="marketing-container">
          <span className="marketing-eyebrow">
            <Sparkles size={15} /> SOBRE O EVE
          </span>

          <h1>
            Tecnologia a serviço
            <br />
            <span>da gestão educacional.</span>
          </h1>

          <p>
            O EVE — Educational Vision Ecosystem — é uma proposta de
            plataforma integrada para conectar gestão escolar, informações
            acadêmicas e inteligência de dados.
          </p>

          <div className="marketing-actions">
            <Link to="/funcionalidades" className="marketing-button">
              Conhecer funcionalidades <ArrowRight size={18} />
            </Link>
            <Link to="/contato" className="marketing-button-secondary">
              Falar com a equipe
            </Link>
          </div>
        </div>
      </section>

      <section className="marketing-section">
        <div className="marketing-container about-intro">
          <div>
            <span className="marketing-eyebrow">NOSSO PROPÓSITO</span>
            <h2>
              Conectar informações.
              <span> Ampliar possibilidades.</span>
            </h2>
          </div>

          <div>
            <p>
              A gestão escolar envolve diferentes pessoas, processos e
              informações. Quando esses elementos ficam dispersos, acompanhar
              a realidade da instituição pode se tornar mais difícil.
            </p>
            <p>
              O EVE nasce com a proposta de reunir esses elementos em uma
              experiência integrada, oferecendo recursos para organizar
              atividades acadêmicas e transformar dados em conhecimento.
            </p>
          </div>
        </div>
      </section>

      <section className="marketing-highlight-section">
        <div className="marketing-container marketing-highlight">
          <div>
            <span className="marketing-eyebrow">EDUCATIONAL VISION ECOSYSTEM</span>
            <h2>
              Uma visão conectada
              <span> da educação.</span>
            </h2>
            <p>
              Mais do que reunir cadastros, a proposta do EVE é aproximar
              gestão, acompanhamento acadêmico e inteligência em uma
              plataforma preparada para evoluir.
            </p>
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

      <section className="marketing-section">
        <div className="marketing-container">
          <div className="marketing-section-heading">
            <span className="marketing-eyebrow">NOSSOS PRINCÍPIOS</span>
            <h2>
              O que orienta
              <span> a experiência EVE.</span>
            </h2>
          </div>

          <div className="marketing-principle-grid">
            {principles.map((item) => {
              const Icon = item.icon;

              return (
                <article className="marketing-principle-card" key={item.title}>
                  <div className="marketing-icon-box">
                    <Icon size={25} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="marketing-bottom-cta">
        <div className="marketing-container">
          <BrainCircuit size={30} />
          <h2>
            Conheça o ecossistema
            <span> EVE.</span>
          </h2>
          <p>Explore os recursos e as possibilidades da plataforma.</p>
          <Link to="/demo" className="marketing-button">
            Ver demonstração <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}

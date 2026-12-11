import "./LoginHero.css";

import {
  BarChart3,
  BrainCircuit,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const featureItems = [
  { label: "Indicadores", detail: "em tempo real", icon: BarChart3 },
  { label: "Inteligência", detail: "artificial", icon: Sparkles },
  { label: "Segurança", detail: "e confiabilidade", icon: ShieldCheck },
];

const LoginHero = () => (
  <section className="login-hero">
    <div className="login-hero-content">
      <div className="hero-logo">
        <span className="hero-logo-mark">
          <BrainCircuit size={40} strokeWidth={1.9} />
        </span>
        <strong>EVE</strong>
        <span className="hero-logo-divider" aria-hidden="true" />
        <span className="hero-logo-name">Educational<br />Vision Ecosystem</span>
      </div>

      <div className="hero-text">
        <span className="hero-badge">
          <Sparkles size={16} />
          Plataforma Inteligente para Gestão Escolar
        </span>

        <h1>
          Transformando dados escolares em <span>decisões inteligentes.</span>
        </h1>

        <p>
          Uma plataforma completa para gestores, coordenadores e professores que
          desejam acompanhar a escola através de indicadores, análises e
          inteligência artificial.
        </p>
      </div>

      <div className="login-features" aria-label="Recursos do EVE">
        {featureItems.map(({ label, detail, icon: Icon }) => (
          <div className="login-feature" key={label}>
            <span className="login-feature-icon"><Icon size={22} /></span>
            <span><strong>{label}</strong><small>{detail}</small></span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default LoginHero;

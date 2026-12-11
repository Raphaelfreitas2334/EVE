import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, BrainCircuit, ExternalLink } from "lucide-react";

import EveButton from "../../../../components/UI/Button";
import EveInput from "../../../../components/UI/Input";

import "./LoginForm.css";

const LoginForm = () => {
  const navigate = useNavigate();
  const [feedback, setFeedback] = useState("");

  return (
    <section className="login-form" aria-labelledby="login-title">
      <div className="login-logo">
        <span className="login-logo-icon"><BrainCircuit size={43} strokeWidth={1.9} /></span>
        <div>
          <h2>EVE</h2>
          <span>Educational Vision Ecosystem</span>
        </div>
      </div>

      <div className="login-header">
        <h1 id="login-title">Bem-vindo de volta <span aria-hidden="true">👋</span></h1>
        <p>Acesse sua conta para continuar no EVE.</p>
      </div>

      <div className="login-fields">
        <EveInput
          label="Email"
          name="email"
          type="email"
          placeholder="Digite seu email"
          autoComplete="username"
        />

        <EveInput
          label="Senha"
          name="password"
          type="password"
          placeholder="Digite sua senha"
          autoComplete="current-password"
        />
      </div>

      <div className="login-options">
        <label className="login-remember">
          <input type="checkbox" defaultChecked />
          <span>Lembrar-me</span>
        </label>
        <button
          className="login-text-button"
          type="button"
          onClick={() => setFeedback("A recuperação de senha ainda não está disponível.")}
        >
          Esqueci minha senha
        </button>
      </div>

      <EveButton
        type="button"
        size="md"
        icon={<ArrowRight size={19} />}
        iconPosition="right"
        className="login-submit"
        onClick={() => navigate("/dashboard")}
      >
        Entrar no EVE
      </EveButton>

      <div className="login-divider"><span>ou continue com</span></div>

      <div className="login-social-buttons">
        <button
          className="login-social-button"
          type="button"
          onClick={() => setFeedback("O acesso Microsoft ainda não está configurado.")}
        >
          <span className="microsoft-mark" aria-hidden="true"><i /><i /><i /><i /></span>
          Microsoft
        </button>
        <button
          className="login-social-button"
          type="button"
          onClick={() => setFeedback("O acesso Google ainda não está configurado.")}
        >
          <span className="google-mark" aria-hidden="true">G</span>
          Google
        </button>
      </div>

      <p className="login-feedback" role="status" aria-live="polite">{feedback}</p>

      <div className="login-support">
        Problemas para acessar?
        <button
          className="login-text-button"
          type="button"
          onClick={() => setFeedback("O canal de suporte ainda não está configurado.")}
        >
          Fale com o suporte <ExternalLink size={15} />
        </button>
      </div>
    </section>
  );
};

export default LoginForm;

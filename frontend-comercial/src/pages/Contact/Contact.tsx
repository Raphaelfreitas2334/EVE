
import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  Mail,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./../MarketingPages.css";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="marketing-page">
      <section className="marketing-hero contact-hero">
        <div className="marketing-container">
          <span className="marketing-eyebrow">
            <Sparkles size={15} /> ENTRE EM CONTATO
          </span>

          <h1>
            Vamos conversar
            <br />
            <span>sobre sua instituição?</span>
          </h1>

          <p>
            Conte um pouco sobre sua necessidade. Queremos ajudar você
            a conhecer as possibilidades do EVE.
          </p>
        </div>
      </section>

      <section className="marketing-section">
        <div className="marketing-container contact-layout">
          <div className="contact-info">
            <span className="marketing-eyebrow">FALE COM A EQUIPE</span>
            <h2>
              Estamos aqui para
              <span> ajudar.</span>
            </h2>
            <p>
              Preencha o formulário para demonstrar seu interesse na
              plataforma, solicitar informações ou conversar sobre
              uma possível contratação.
            </p>

            <div className="contact-info-card">
              <div className="marketing-icon-box">
                <Mail size={23} />
              </div>
              <div>
                <strong>E-mail</strong>
                <a href="mailto:contato@eve.edu.br">
                  contato@eve.edu.br
                </a>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="marketing-icon-box">
                <MessageCircle size={23} />
              </div>
              <div>
                <strong>Atendimento</strong>
                <span>Entre em contato pelo formulário.</span>
              </div>
            </div>

            <div className="contact-security">
              <ShieldCheck size={19} />
              <span>
                Seus dados serão utilizados para tratar sua solicitação
                de contato.
              </span>
            </div>
          </div>

          <div className="contact-form-card">
            {submitted ? (
              <div className="contact-success">
                <div className="marketing-icon-box">
                  <ShieldCheck size={32} />
                </div>
                <h3>Formulário preenchido!</h3>
                <p>
                  A interface está pronta. O envio ainda depende da
                  integração com o serviço de contato do EVE.
                </p>
                <button
                  type="button"
                  className="marketing-button"
                  onClick={() => setSubmitted(false)}
                >
                  Preencher novamente
                </button>
              </div>
            ) : (
              <>
                <h3>Envie sua mensagem</h3>
                <p>Preencha os campos abaixo.</p>

                <form onSubmit={handleSubmit}>
                  <div className="marketing-form-grid">
                    <label>
                      Nome completo *
                      <input
                        name="name"
                        type="text"
                        placeholder="Seu nome"
                        required
                      />
                    </label>

                    <label>
                      E-mail *
                      <input
                        name="email"
                        type="email"
                        placeholder="seu@email.com"
                        required
                      />
                    </label>

                    <label>
                      Instituição
                      <input
                        name="institution"
                        type="text"
                        placeholder="Nome da instituição"
                      />
                    </label>

                    <label>
                      Assunto *
                      <select name="subject" defaultValue="" required>
                        <option value="" disabled>
                          Selecione um assunto
                        </option>
                        <option value="plans">Planos e contratação</option>
                        <option value="demo">Solicitar demonstração</option>
                        <option value="features">Funcionalidades</option>
                        <option value="other">Outro assunto</option>
                      </select>
                    </label>

                    <label className="form-full">
                      Mensagem *
                      <textarea
                        name="message"
                        rows={5}
                        placeholder="Como podemos ajudar?"
                        required
                      />
                    </label>
                  </div>

                  <button type="submit" className="marketing-button">
                    Enviar mensagem <ArrowRight size={18} />
                  </button>

                  <span className="contact-form-disclaimer">
                    Formulário demonstrativo. Nenhuma mensagem será enviada
                    até a integração do serviço de contato.
                  </span>
                </form>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="marketing-bottom-cta">
        <div className="marketing-container">
          <Sparkles size={30} />
          <h2>
            Ainda conhecendo o EVE?
            <span> Explore a plataforma.</span>
          </h2>
          <p>Veja uma demonstração ilustrativa dos recursos.</p>
          <Link to="/demo" className="marketing-button">
            Ver demonstração <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}

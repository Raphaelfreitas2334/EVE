import { useState } from "react";
import { ArrowRight, ArrowUpRight, BrainCircuit, Check, ChevronDown, CircleHelp, Database, GraduationCap, HardDrive, Layers3, LockKeyhole, Sparkles, UsersRound, X } from "lucide-react";
import "./Pricing.css";
import CheckoutModal from "../../components/checkout/CheckoutModal";

type Plan = { name: string; description: string; monthly: number | null; students: string; users: string; storage: string; featured?: boolean; features: string[]; cta: string };
const plans: Plan[] = [
  { name: "Essencial", description: "O necessário para organizar a rotina da sua instituição.", monthly: 149.9, students: "Até 200 alunos", users: "Até 10 usuários", storage: "10 GB", features: ["Gestão de alunos e professores", "Turmas e disciplinas", "Controle de frequência", "Lançamento de notas", "Dashboard essencial", "EVE AI com cota inicial"], cta: "Começar com Essencial" },
  { name: "Profissional", description: "Mais controle, acompanhamento e inteligência para crescer.", monthly: 299.9, students: "Até 800 alunos", users: "Até 30 usuários", storage: "50 GB", featured: true, features: ["Tudo do Essencial", "Relatórios avançados", "Histórico e evolução acadêmica", "Alertas de frequência", "Permissões avançadas", "EVE AI com cota ampliada"], cta: "Escolher Profissional" },
  { name: "Enterprise", description: "Uma estrutura robusta para instituições de grande porte.", monthly: 699.9, students: "Até 2.000 alunos", users: "Até 100 usuários", storage: "200 GB", features: ["Tudo do Profissional", "Indicadores e análises avançadas", "Análises preditivas", "Personalização ampliada", "Gestão avançada de acessos", "EVE AI com uso ampliado"], cta: "Falar com especialista" },
  { name: "Flex", description: "Monte uma solução de acordo com a realidade da sua instituição.", monthly: null, students: "Personalizável", users: "Personalizável", storage: "Sob medida", features: ["Seleção de módulos", "Escolha de funcionalidades", "Capacidade personalizada", "Armazenamento configurável", "Serviços adicionais", "Proposta personalizada"], cta: "Configurar meu EVE Flex" },
];
const groups = [
  { title: "Gestão acadêmica", rows: [["Cadastro e gestão de alunos", "check", "check", "check", "check"], ["Gestão de professores", "check", "check", "check", "check"], ["Turmas e disciplinas", "check", "check", "check", "check"], ["Controle de frequência", "check", "check", "check", "check"], ["Lançamento de notas e médias", "check", "check", "check", "check"], ["Histórico e evolução acadêmica", "—", "check", "check", "config"], ["Alertas de baixa frequência", "—", "check", "check", "config"]] },
  { title: "Indicadores e inteligência", rows: [["Dashboard institucional", "Essencial", "Avançado", "Personalizável", "Config."], ["Relatórios gerenciais", "Básicos", "Avançados", "Completos", "Config."], ["Comparativos e tendências", "—", "Limitado", "Completo", "Config."], ["Análises preditivas", "—", "—", "check", "Config."], ["Assistente EVE AI", "Essencial", "Ampliado", "Ampliado", "Config."]] },
  { title: "Administração e capacidade", rows: [["Usuários administrativos", "10", "30", "100", "Sob medida"], ["Alunos ativos", "200", "800", "2.000", "Sob medida"], ["Armazenamento incluído", "10 GB", "50 GB", "200 GB", "Sob medida"], ["Permissões avançadas", "—", "check", "check", "Config."], ["Personalização institucional", "Básica", "Ampliada", "Completa", "Config."]] },
];
const faqs = [
  ["Posso mudar de plano depois da contratação?", "Sim. A instituição poderá solicitar a mudança de plano. As condições e o momento da alteração serão apresentados antes da confirmação."],
  ["O que acontece se minha instituição ultrapassar o limite de alunos?", "O EVE permite contratar alunos adicionais conforme a tarifa do plano ou avaliar a mudança para uma categoria com maior capacidade."],
  ["Qual é a diferença entre Enterprise e Flex?", "O Enterprise possui recursos e capacidades predefinidos. No Flex, a instituição monta uma configuração personalizada de módulos e capacidade."],
  ["O desconto anual é aplicado sobre qual valor?", "Nos planos fixos, o desconto de 10% é aplicado sobre a licença. No EVE Flex, o desconto é aplicado sobre a mensalidade estimada da configuração escolhida. Os cálculos são arredondados em centavos."],
  ["Posso contratar armazenamento adicional?", "Sim. Existem pacotes adicionais de armazenamento que podem ser contratados conforme a necessidade da instituição."],
  ["Meus dados ficam disponíveis se houver algum problema com a assinatura?", "O acesso aos dados acadêmicos deve ser preservado. As condições de acesso e regularização serão apresentadas nos termos de contratação."],
];
const roundMoney = (value: number) => Math.round((value + Number.EPSILON) * 100) / 100;
const money = (value: number) => roundMoney(value).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
function Cell({ value }: { value: string }) { return value === "check" ? <Check className="comparison-check" size={17} aria-label="Incluído" /> : value === "—" ? <X className="comparison-no" size={16} aria-label="Não incluído" /> : <span className="comparison-text">{value === "config" ? "Configurável" : value}</span>; }

export default function Pricing() {
  const [annual, setAnnual] = useState(false);
  const [expanded, setExpanded] = useState(groups.map(g => g.title));
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const toggleGroup = (title: string) => setExpanded(current => current.includes(title) ? current.filter(x => x !== title) : [...current, title]);

  return <main className="pricing-page">
    <section className="pricing-hero"><div className="pricing-hero-glow" /><div className="pricing-container pricing-hero-content">
      <span className="pricing-eyebrow"><Sparkles size={14} /> PLANOS E CONTRATAÇÃO</span>
      <h1>A gestão ideal para sua instituição.<span> Do seu jeito.</span></h1>
      <p>Escolha a estrutura que acompanha o momento da sua instituição. Comece com o essencial ou personalize sua experiência com o EVE Flex.</p>
      <div className="pricing-billing-toggle" role="group" aria-label="Periodicidade de cobrança"><button className={!annual ? "active" : ""} onClick={() => setAnnual(false)}>Mensal</button><button className={annual ? "active" : ""} onClick={() => setAnnual(true)}>Anual <span>10% OFF</span></button></div>
      <small className="billing-caption">{annual ? "Valores equivalentes mensais. Cobrança anual." : "Cobrança mensal, sem compromisso anual."}</small>
    </div></section>

    <section className="pricing-plans-section pricing-container"><div className="pricing-cards">{plans.map(plan => {
      const annualEquivalent = plan.monthly === null ? null : roundMoney(plan.monthly * 0.9);
      const annualTotal = annualEquivalent === null ? null : roundMoney(annualEquivalent * 12);
      const price = annual ? annualEquivalent : plan.monthly;
      return <article className={`pricing-card ${plan.featured ? "pricing-card-featured" : ""} ${plan.name === "Flex" ? "pricing-card-flex" : ""}`} key={plan.name}>
        {plan.featured && <div className="popular-ribbon">MAIS ESCOLHIDO</div>}
        <div className="pricing-card-top"><div className="plan-symbol">{plan.name === "Flex" ? <Layers3 /> : plan.name === "Enterprise" ? <BrainCircuit /> : <GraduationCap />}</div><h2>{plan.name}</h2><p>{plan.description}</p></div>
        <div className="plan-price">{price === null ? <><strong className="custom-price">Sob consulta</strong><span>Configuração personalizada</span></> : <><div className="price-line"><strong>{money(price)}</strong><span>/ mês</span></div>{annual ? <small>{money(annualTotal ?? 0)} por ano</small> : <small>ou economize 10% no anual</small>}</>}</div>
        <div className="plan-capacities"><div><GraduationCap size={17} /><span>{plan.students}</span></div><div><UsersRound size={17} /><span>{plan.users}</span></div><div><Database size={17} /><span>{plan.storage} de armazenamento</span></div></div>
        <div className="plan-features"><span className="plan-features-label">O que está incluído</span>{plan.features.map(feature => <div className="plan-feature" key={feature}><Check size={16} /><span>{feature}</span></div>)}</div>
        <button type="button" className={`plan-cta ${plan.featured ? "plan-cta-primary" : ""}`} onClick={() => setSelectedPlan(plan)}>{plan.cta} <ArrowRight size={17} /></button>
      </article>;
    })}</div><p className="pricing-disclaimer">Valores apresentados em reais. Recursos e capacidades estão sujeitos à configuração e às condições do plano contratado.</p></section>

    <section className="pricing-benefits"><div className="pricing-container"><div className="pricing-section-heading"><span className="pricing-eyebrow">COMPARE COM TRANQUILIDADE</span><h2>Encontre o plano que faz sentido <span>para sua escola.</span></h2><p>Veja os recursos disponíveis em cada modalidade e compare os limites de cada plano.</p></div>
      <div className="comparison-wrap"><div className="comparison-table-scroll"><table className="comparison-table"><thead><tr><th>Recursos</th><th>Essencial</th><th>Profissional</th><th>Enterprise</th><th>Flex</th></tr></thead>{groups.map(group => <tbody key={group.title}><tr className="comparison-group-row"><td colSpan={5}><button type="button" onClick={() => toggleGroup(group.title)}><span>{group.title}</span><ChevronDown className={expanded.includes(group.title) ? "rotated" : ""} size={18} /></button></td></tr>{expanded.includes(group.title) && group.rows.map(row => <tr key={row[0]}><td>{row[0]}</td>{row.slice(1).map((value, index) => <td key={`${row[0]}-${index}`}><Cell value={value} /></td>)}</tr>)}</tbody>)}</table></div><div className="comparison-legend"><span><Check size={14} /> Incluso no plano</span><span><X size={14} /> Não incluso</span><span>Configurável: disponível conforme proposta Flex</span></div></div>
    </div></section>

    <section className="pricing-addons pricing-container"><div className="pricing-section-heading"><span className="pricing-eyebrow">CRESÇA NO SEU RITMO</span><h2>Precisa de mais? <span>Adicione recursos.</span></h2><p>Amplie a capacidade da sua instituição sem complicar sua gestão.</p></div>
      <div className="addons-grid"><article className="addon-card"><div className="addon-icon"><GraduationCap /></div><h3>Alunos adicionais</h3><p>Amplie a capacidade de alunos ativos conforme a categoria contratada.</p><div className="addon-rates"><span>Essencial <strong>R$ 0,90</strong></span><span>Profissional <strong>R$ 0,50</strong></span><span>Enterprise <strong>R$ 0,30</strong></span><small>por aluno adicional / mês</small></div></article>
      <article className="addon-card"><div className="addon-icon"><UsersRound /></div><h3>Usuários adicionais</h3><p>Inclua novos usuários administrativos na plataforma.</p><div className="addon-price">R$ 4,90 <small>/ usuário / mês</small></div></article>
      <article className="addon-card"><div className="addon-icon"><HardDrive /></div><h3>Armazenamento extra</h3><p>Escolha um pacote para guardar mais documentos e arquivos.</p><div className="storage-options"><span>50 GB <strong>R$ 29,90</strong></span><span>100 GB <strong>R$ 49,90</strong></span><span>250 GB <strong>R$ 99,90</strong></span><span>500 GB <strong>R$ 169,90</strong></span></div></article></div>
      <div className="addons-note"><CircleHelp size={18} /><span>Pacotes adicionais de EVE AI poderão ser contratados. Consulte as condições disponíveis.</span></div>
    </section>

    <section className="pricing-faq"><div className="pricing-container faq-layout"><div className="pricing-section-heading"><span className="pricing-eyebrow">DÚVIDAS FREQUENTES</span><h2>Tudo o que você precisa <span>saber.</span></h2><p>Se ainda tiver dúvidas, nossa equipe pode ajudar a encontrar a melhor configuração.</p><a href="mailto:contato@eve.edu.br" className="faq-contact">Falar com nossa equipe <ArrowUpRight size={16} /></a></div>
      <div className="faq-list">{faqs.map(([question, answer], index) => <article className={`faq-item ${openFaq === index ? "faq-open" : ""}`} key={question}><button type="button" onClick={() => setOpenFaq(openFaq === index ? null : index)}><span>{question}</span><ChevronDown size={19} /></button>{openFaq === index && <p>{answer}</p>}</article>)}</div>
    </div></section>

    <section className="pricing-final-cta pricing-container"><div className="pricing-final-content"><div className="pricing-final-icon"><LockKeyhole size={25} /></div><span className="pricing-eyebrow">EVE • GESTÃO ESCOLAR INTELIGENTE</span><h2>Pronto para transformar <span>sua gestão?</span></h2><p>Escolha seu plano ou converse com nossa equipe para encontrar a configuração ideal.</p><a href="mailto:contato@eve.edu.br" className="pricing-final-button">Fale com nossa equipe <ArrowRight size={18} /></a></div></section>
    <footer className="pricing-footer"><div className="pricing-container pricing-footer-inner"><a href="/" className="pricing-footer-brand"><BrainCircuit size={24} /><strong>EVE</strong><span>Educational Vision Ecosystem</span></a><p>Transformando dados escolares em decisões inteligentes.</p><span>© {new Date().getFullYear()} EVE. Todos os direitos reservados.</span></div></footer>
    {selectedPlan && <CheckoutModal key={`${selectedPlan.name}-${annual ? "anual" : "mensal"}`} planName={selectedPlan.name} monthlyPrice={selectedPlan.monthly} annualPrice={selectedPlan.monthly === null ? null : roundMoney(selectedPlan.monthly * 0.9)} billingCycle={annual ? "anual" : "mensal"} onClose={() => setSelectedPlan(null)} />}
  </main>;
}

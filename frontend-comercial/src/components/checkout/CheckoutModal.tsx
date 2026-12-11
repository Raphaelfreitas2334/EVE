import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Building2,
  Check,
  CreditCard,
  GraduationCap,
  HardDrive,
  LockKeyhole,
  Layers3,
  QrCode,
  ShieldCheck,
  Sparkles,
  UsersRound,
  Wallet,
  X,
} from "lucide-react";
import "./CheckoutModal.css";

type BillingCycle = "mensal" | "anual";
type PaymentMethod = "card" | "pix" | "boleto";
type CapacityPolicy = "charge" | "block";
type CepStatus = "idle" | "loading" | "success" | "not-found" | "error";
type CheckoutModalProps = {
  planName: string;
  monthlyPrice: number | null;
  annualPrice: number | null;
  billingCycle: BillingCycle;
  onClose: () => void;
};

type FormData = {
  cnpj: string;
  legalName: string;
  tradeName: string;
  institutionType: string;
  cep: string;
  address: string;
  addressNumber: string;
  complement: string;
  neighborhood: string;
  city: string;
  state: string;
  responsibleName: string;
  cpf: string;
  email: string;
  phone: string;
  position: string;
  password: string;
  confirmPassword: string;
};

type ViaCepResponse = {
  erro?: boolean;
  logradouro?: string;
  complemento?: string;
  bairro?: string;
  localidade?: string;
  uf?: string;
};

const initialForm: FormData = {
  cnpj: "",
  legalName: "",
  tradeName: "",
  institutionType: "",
  cep: "",
  address: "",
  addressNumber: "",
  complement: "",
  neighborhood: "",
  city: "",
  state: "",
  responsibleName: "",
  cpf: "",
  email: "",
  phone: "",
  position: "",
  password: "",
  confirmPassword: "",
};

const moduleOptions = [
  { name: "Dashboard", description: "Visão geral e indicadores da instituição." },
  { name: "Alunos", description: "Cadastro, histórico e acompanhamento de estudantes." },
  { name: "Professores", description: "Cadastro, vínculos e gestão docente." },
  { name: "Turmas", description: "Organização de turmas e vínculos acadêmicos." },
  { name: "Disciplinas", description: "Matriz, disciplinas e organização curricular." },
  { name: "Presenças", description: "Frequência, faltas e alertas." },
  { name: "Notas", description: "Lançamentos, médias e evolução acadêmica." },
  { name: "Usuários e permissões", description: "Acessos, perfis e níveis de permissão." },
  { name: "Configurações", description: "Identidade e parâmetros institucionais." },
  { name: "EVE AI", description: "Assistente inteligente e análises em linguagem natural." },
];

// Tabela inicial de simulação do Flex. Os valores ficam centralizados para facilitar
// o ajuste comercial; não representam uma proposta ou preço contratual definitivo.
const FLEX_BASE_PRICE = 79.9;
const FLEX_MODULE_RATE: Record<string, number> = {
  Dashboard: 0.01,
  Alunos: 0.02,
  Professores: 0.02,
  Turmas: 0.02,
  Disciplinas: 0.01,
  Presenças: 0.02,
  Notas: 0.02,
  "Usuários e permissões": 0.01,
  Configurações: 0.01,
  "EVE AI": 0.04,
};
const FLEX_FEATURES = [
  { name: "Relatórios gerenciais avançados", price: 19.9 },
  { name: "Histórico e evolução acadêmica", price: 14.9 },
  { name: "Alertas de frequência", price: 9.9 },
  { name: "Análises preditivas", price: 39.9 },
  { name: "Importação em lote", price: 9.9 },
  { name: "Personalização institucional", price: 19.9 },
  { name: "Integrações e serviços externos", price: 29.9 },
  { name: "Pacotes adicionais de EVE AI", price: 29.9 },
];
const STORAGE_PRICES: Record<string, number> = {
  "10": 0,
  "50": 29.9,
  "100": 49.9,
  "250": 99.9,
  "500": 169.9,
};
const STORAGE_OPTIONS = [
  { value: "10", label: "10 GB incluídos", price: 0 },
  { value: "50", label: "50 GB", price: 29.9 },
  { value: "100", label: "100 GB", price: 49.9 },
  { value: "250", label: "250 GB", price: 99.9 },
  { value: "500", label: "500 GB", price: 169.9 },
];
const FIXED_PLAN_LIMITS: Record<string, { students: number; users: number; storage: number; studentRate: number }> = {
  Essencial: { students: 200, users: 10, storage: 10, studentRate: 0.9 },
  Profissional: { students: 800, users: 30, storage: 50, studentRate: 0.5 },
  Enterprise: { students: 2000, users: 100, storage: 200, studentRate: 0.3 },
};

const roundMoney = (value: number) => Math.round((value + Number.EPSILON) * 100) / 100;
const formatMoney = (value: number) =>
  roundMoney(value).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const onlyDigits = (value: string, limit = 99) => value.replace(/\D/g, "").slice(0, limit);
const onlyAlphaNumeric = (value: string, limit = 14) =>
  value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, limit);

function maskCnpj(value: string) {
  const raw = onlyAlphaNumeric(value);
  return raw
    .replace(/^(\w{2})(\w)/, "$1.$2")
    .replace(/^(\w{2}\.\w{3})(\w)/, "$1.$2")
    .replace(/^(\w{2}\.\w{3}\.\w{3})(\w)/, "$1/$2")
    .replace(/^(\w{2}\.\w{3}\.\w{3}\/\w{4})(\w)/, "$1-$2");
}
function maskCpf(value: string) {
  return onlyDigits(value, 11)
    .replace(/^(\d{3})(\d)/, "$1.$2")
    .replace(/^(\d{3}\.\d{3})(\d)/, "$1.$2")
    .replace(/^(\d{3}\.\d{3}\.\d{3})(\d)/, "$1-$2");
}
function maskCep(value: string) {
  return onlyDigits(value, 8).replace(/^(\d{5})(\d)/, "$1-$2");
}
function maskPhone(value: string) {
  const digits = onlyDigits(value, 11);
  if (digits.length <= 2) return digits.length ? `(${digits}` : "";
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}
function maskCardNumber(value: string) {
  return onlyDigits(value, 19).replace(/(.{4})/g, "$1 ").trim();
}
function maskExpiry(value: string) {
  return onlyDigits(value, 4).replace(/^(\d{2})(\d)/, "$1/$2");
}

function isValidCpf(value: string) {
  const cpf = onlyDigits(value, 11);
  if (cpf.length !== 11 || /^(\d)\1+$/.test(cpf)) return false;
  const digit = (base: string, factor: number) => {
    let sum = 0;
    for (const char of base) sum += Number(char) * factor--;
    const result = (sum * 10) % 11;
    return result === 10 ? 0 : result;
  };
  return digit(cpf.slice(0, 9), 10) === Number(cpf[9]) &&
    digit(cpf.slice(0, 10), 11) === Number(cpf[10]);
}

function isValidCnpj(value: string) {
  const cnpj = onlyAlphaNumeric(value);
  if (cnpj.length !== 14 || /^(.)\1+$/.test(cnpj)) return false;
  const calculateDigit = (base: string, weights: number[]) => {
    const sum = [...base].reduce((total, char, index) => {
      // Regra oficial do CNPJ alfanumérico: valor ASCII do caractere menos 48.
      return total + (char.charCodeAt(0) - 48) * weights[index];
    }, 0);
    const remainder = sum % 11;
    return remainder < 2 ? 0 : 11 - remainder;
  };
  const first = calculateDigit(cnpj.slice(0, 12), [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]);
  const second = calculateDigit(cnpj.slice(0, 13), [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]);
  return first === Number(cnpj[12]) && second === Number(cnpj[13]);
}

function isValidCardNumber(value: string) {
  const digits = onlyDigits(value);
  if (digits.length < 13 || digits.length > 19) return false;
  let sum = 0;
  let shouldDouble = false;
  for (let index = digits.length - 1; index >= 0; index -= 1) {
    let digit = Number(digits[index]);
    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    shouldDouble = !shouldDouble;
  }
  return sum % 10 === 0;
}

export default function CheckoutModal({
  planName,
  monthlyPrice,
  annualPrice,
  billingCycle,
  onClose,
}: CheckoutModalProps) {
  const isFlex = planName === "Flex";
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormData>(initialForm);
  const [cepStatus, setCepStatus] = useState<CepStatus>("idle");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card");
  const [selectedModules, setSelectedModules] = useState<string[]>([
    "Dashboard", "Alunos", "Professores", "Turmas", "Disciplinas", "Presenças", "Notas",
  ]);
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [studentCapacity, setStudentCapacity] = useState("500");
  const [userCapacity, setUserCapacity] = useState("20");
  const [storageCapacity, setStorageCapacity] = useState("50");
  const [fixedCycle, setFixedCycle] = useState<BillingCycle>(billingCycle);
  const [flexCycle, setFlexCycle] = useState<BillingCycle>(billingCycle);
  const [allowOverages, setAllowOverages] = useState(false);
  const [capacityPolicy, setCapacityPolicy] = useState<CapacityPolicy>("block");
  const [fixedExtraStorage, setFixedExtraStorage] = useState("Nenhum");
  const [reviewConfirmed, setReviewConfirmed] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [finished, setFinished] = useState(false);
  const [cardholder, setCardholder] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");

  const fixedSteps = ["Instituição", "Responsável", "Revisão", "Pagamento"];
  const flexSteps = ["Módulos", "Capacidade", "Instituição", "Responsável", "Revisão", "Pagamento"];
  const steps = isFlex ? flexSteps : fixedSteps;
  const paymentStep = steps.length - 1;
  const fixedLimits = FIXED_PLAN_LIMITS[planName] ?? FIXED_PLAN_LIMITS.Essencial;
  const fixedStoragePrice = fixedExtraStorage === "Nenhum"
    ? 0
    : STORAGE_PRICES[fixedExtraStorage.replace(" GB", "")] ?? 0;

  const flexEstimate = useMemo(() => {
    const studentRate = selectedModules.reduce((sum, module) => sum + (FLEX_MODULE_RATE[module] ?? 0), 0);
    const studentsValue = Math.max(0, Number(studentCapacity) || 0) * studentRate;
    const additionalUsers = Math.max(0, (Number(userCapacity) || 0) - 10);
    const usersValue = additionalUsers * 4.9;
    const storageValue = STORAGE_PRICES[storageCapacity] ?? 0;
    const featuresValue = selectedFeatures.reduce(
      (sum, feature) => sum + (FLEX_FEATURES.find((item) => item.name === feature)?.price ?? 0),
      0,
    );
    const monthly = roundMoney(FLEX_BASE_PRICE + studentsValue + usersValue + storageValue + featuresValue);
    // O desconto anual de 10% incide sobre toda a mensalidade estimada do Flex.
    // O desconto e os totais são arredondados em centavos para evitar diferenças de float.
    const annualEquivalent = roundMoney(monthly * 0.90);
    const annualDiscount = roundMoney(monthly - annualEquivalent);
    return {
      base: FLEX_BASE_PRICE,
      studentRate,
      studentsValue: roundMoney(studentsValue),
      usersValue: roundMoney(usersValue),
      additionalUsers,
      storageValue: roundMoney(storageValue),
      featuresValue: roundMoney(featuresValue),
      monthly,
      annualDiscount,
      annualEquivalent,
      annualTotal: roundMoney(annualEquivalent * 12),
    };
  }, [selectedFeatures, selectedModules, storageCapacity, studentCapacity, userCapacity]);

  // Recalcula o anual no front a partir do preço mensal para validar os 10%,
  // sem depender exclusivamente do valor anual recebido pela tela de preços.
  const fixedAnnualEquivalent = monthlyPrice === null
    ? annualPrice ?? 0
    : roundMoney(monthlyPrice * 0.90);
  const fixedMonthlyAmount = fixedCycle === "anual"
    ? fixedAnnualEquivalent
    : monthlyPrice ?? 0;
  const fixedAnnualDiscountMonthly = roundMoney((monthlyPrice ?? 0) - fixedAnnualEquivalent);
  const fixedAnnualDiscountTotal = roundMoney(fixedAnnualDiscountMonthly * 12);
  // Pacotes automáticos de armazenamento só entram na cobrança quando ativados.
  const fixedAnnualTotal = roundMoney(fixedAnnualEquivalent * 12);
  const fixedBilledAmount = fixedCycle === "anual"
    ? fixedAnnualTotal
    : fixedMonthlyAmount;
  const priceLabel = isFlex
    ? `${formatMoney(flexCycle === "anual" ? flexEstimate.annualEquivalent : flexEstimate.monthly)} / mês`
    : fixedCycle === "anual"
      ? formatMoney(fixedBilledAmount)
      : `${formatMoney(fixedBilledAmount)} / mês`;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  useEffect(() => {
    const cep = onlyDigits(form.cep, 8);
    if (cep.length !== 8) return;

    const controller = new AbortController();
    let active = true;

    fetch(`https://viacep.com.br/ws/${cep}/json/`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Falha ao consultar o CEP.");
        return response.json() as Promise<ViaCepResponse>;
      })
      .then((data) => {
        if (!active) return;
        if (data.erro) {
          setCepStatus("not-found");
          setForm((current) => ({ ...current, address: "", complement: "", neighborhood: "", city: "", state: "" }));
          return;
        }
        setForm((current) => ({
          ...current,
          address: data.logradouro ?? "",
          complement: data.complemento ?? "",
          neighborhood: data.bairro ?? "",
          city: data.localidade ?? "",
          state: data.uf ?? "",
        }));
        setCepStatus("success");
      })
      .catch((error: unknown) => {
        if (!active || (error instanceof DOMException && error.name === "AbortError")) return;
        setCepStatus("error");
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [form.cep]);

  const updateForm = (field: keyof FormData, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };
  const toggleItem = (item: string, current: string[], update: (items: string[]) => void) => {
    update(current.includes(item) ? current.filter((value) => value !== item) : [...current, item]);
  };

  const handleStepSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isFlex && step === 0 && selectedModules.length === 0) return;

    if (institutionStep) {
      if (!isValidCnpj(form.cnpj)) {
        window.alert("Informe um CNPJ válido. O campo aceita o formato numérico e o novo formato alfanumérico.");
        return;
      }
      if (onlyDigits(form.cep).length !== 8 || cepStatus !== "success") {
        window.alert("Informe um CEP válido e aguarde o preenchimento automático do endereço.");
        return;
      }
    }
    if (responsibleStep) {
      if (!isValidCpf(form.cpf)) {
        window.alert("Informe um CPF válido.");
        return;
      }
      if (![10, 11].includes(onlyDigits(form.phone).length)) {
        window.alert("Informe um telefone com DDD e 10 ou 11 dígitos.");
        return;
      }
      if (form.password !== form.confirmPassword) {
        window.alert("As senhas informadas não coincidem.");
        return;
      }
    }
    setStep((current) => Math.min(current + 1, paymentStep));
  };

  const finishPreview = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!acceptedTerms) return;
    setFinished(true);
  };

  const institutionStep = step === (isFlex ? 2 : 0);
  const responsibleStep = step === (isFlex ? 3 : 1);
  const reviewStep = step === (isFlex ? 4 : 2);

  const renderFixedAddons = () => (
    <div className="checkout-review-block checkout-addons-block">
      <h4><Sparkles size={16} /> Adicionais e excedentes</h4>
      <p><strong>Quer deixar os adicionais ativos automaticamente?</strong></p>
      <span>Veja as tarifas mesmo sem autorizar agora. Se ultrapassar os limites, o EVE só realizará cobranças automáticas quando você permitir.</span>
      <label className="checkout-addon-optin">
        <input type="checkbox" checked={allowOverages} onChange={(event) => {
          setAllowOverages(event.target.checked);
          if (!event.target.checked) setFixedExtraStorage("Nenhum");
        }} />
        <span><b>Sim, autorizo a cobrança automática de adicionais</b><small>Você poderá alterar essa preferência posteriormente.</small></span>
      </label>
      <div className="checkout-addon-details">
        <div><span>Aluno acima de {fixedLimits.students.toLocaleString("pt-BR")} alunos</span><strong>{formatMoney(fixedLimits.studentRate)} / aluno / mês</strong></div>
        <div><span>Usuário acima de {fixedLimits.users} usuários</span><strong>R$ 4,90 / usuário / mês</strong></div>
        <label className="checkout-field checkout-addon-storage">
          <span>Pacote automático ao atingir o limite de armazenamento</span>
          <select value={fixedExtraStorage} onChange={(event) => setFixedExtraStorage(event.target.value)} disabled={!allowOverages}>
            <option value="Nenhum">Não contratar pacote automático</option>
            <option value="50 GB">50 GB — R$ 29,90 / mês quando ativado</option>
            <option value="100 GB">100 GB — R$ 49,90 / mês quando ativado</option>
            <option value="250 GB">250 GB — R$ 99,90 / mês quando ativado</option>
            <option value="500 GB">500 GB — R$ 169,90 / mês quando ativado</option>
          </select>
        </label>
        <small>{allowOverages
          ? "Alunos e usuários serão cobrados por unidade excedente. O armazenamento só entra na cobrança quando o pacote selecionado for ativado ao atingir o limite."
          : "As tarifas ficam visíveis para consulta, mas nenhuma cobrança automática será realizada sem sua autorização. Ative a opção acima para habilitar o pacote automático de armazenamento."}</small>
      </div>
    </div>
  );

  const renderInstitution = () => (
    <div className="checkout-fields-grid">
      <label className="checkout-field">
        <span>CNPJ <b>*</b></span>
        <input value={form.cnpj} onChange={(event) => updateForm("cnpj", maskCnpj(event.target.value))} placeholder="00.000.000/0000-00" maxLength={18} autoComplete="organization" required />
        <small> Aceita CNPJ numérico e alfanumérico.</small>
      </label>
      <label className="checkout-field checkout-field-wide">
        <span>Razão social <b>*</b></span>
        <input value={form.legalName} onChange={(event) => updateForm("legalName", event.target.value)} placeholder="Nome registrado da instituição" autoComplete="organization" required />
      </label>
      <label className="checkout-field">
        <span>Nome fantasia</span>
        <input value={form.tradeName} onChange={(event) => updateForm("tradeName", event.target.value)} placeholder="Como a escola é conhecida" />
      </label>
      <label className="checkout-field">
        <span>Tipo de instituição <b>*</b></span>
        <select value={form.institutionType} onChange={(event) => updateForm("institutionType", event.target.value)} required>
          <option value="">Selecione</option>
          <option>Escola particular</option>
          <option>Rede de ensino</option>
          <option>Faculdade / Centro universitário</option>
          <option>Curso livre / Técnico</option>
          <option>Outra instituição</option>
        </select>
      </label>
      <div className="checkout-form-divider"><Building2 size={16} /> Endereço da instituição</div>
      <label className="checkout-field checkout-field-small">
        <span>CEP <b>*</b></span>
        <input value={form.cep} onChange={(event) => {
          const nextCep = maskCep(event.target.value);
          updateForm("cep", nextCep);
          setForm((current) => ({ ...current, address: "", complement: "", neighborhood: "", city: "", state: "" }));
          setCepStatus(onlyDigits(nextCep).length === 8 ? "loading" : "idle");
        }} placeholder="00000-000" inputMode="numeric" maxLength={9} autoComplete="postal-code" required />
        <small className={`checkout-cep-status ${cepStatus}`}>
          {cepStatus === "loading" && "Consultando CEP..."}
          {cepStatus === "success" && "Endereço encontrado e preenchido automaticamente."}
          {cepStatus === "not-found" && "CEP não encontrado. Confira os números informados."}
          {cepStatus === "error" && "Não foi possível consultar. Verifique sua conexão e tente novamente."}
          {cepStatus === "idle" && "Digite o CEP para preencher o endereço automaticamente."}
        </small>
      </label>
      <label className="checkout-field checkout-field-wide">
        <span>Endereço <b>*</b></span>
        <input value={form.address} readOnly placeholder="Preenchido automaticamente pelo CEP" autoComplete="address-line1" required />
      </label>
      <label className="checkout-field checkout-field-small">
        <span>Número <b>*</b></span>
        <input value={form.addressNumber} onChange={(event) => updateForm("addressNumber", onlyDigits(event.target.value, 10))} placeholder="Nº" inputMode="numeric" pattern="[0-9]+" required />
      </label>
      <label className="checkout-field">
        <span>Complemento</span>
        <input value={form.complement} readOnly placeholder="Preenchido automaticamente, quando disponível" />
      </label>
      <label className="checkout-field">
        <span>Bairro <b>*</b></span>
        <input value={form.neighborhood} readOnly placeholder="Preenchido automaticamente" required />
      </label>
      <label className="checkout-field">
        <span>Cidade <b>*</b></span>
        <input value={form.city} readOnly placeholder="Preenchido automaticamente" required />
      </label>
      <label className="checkout-field checkout-field-small">
        <span>UF <b>*</b></span>
        <input value={form.state} readOnly placeholder="UF" maxLength={2} required />
      </label>
    </div>
  );

  const renderResponsible = () => (
    <div className="checkout-fields-grid">
      <label className="checkout-field checkout-field-wide">
        <span>Nome completo <b>*</b></span>
        <input value={form.responsibleName} onChange={(event) => updateForm("responsibleName", event.target.value)} placeholder="Nome do responsável pela contratação" autoComplete="name" required />
      </label>
      <label className="checkout-field">
        <span>CPF <b>*</b></span>
        <input value={form.cpf} onChange={(event) => updateForm("cpf", maskCpf(event.target.value))} placeholder="000.000.000-00" inputMode="numeric" maxLength={14} autoComplete="off" required />
      </label>
      <label className="checkout-field">
        <span>Cargo / função</span>
        <input value={form.position} onChange={(event) => updateForm("position", event.target.value)} placeholder="Ex.: Diretor(a)" />
      </label>
      <label className="checkout-field">
        <span>E-mail <b>*</b></span>
        <input type="email" value={form.email} onChange={(event) => updateForm("email", event.target.value)} placeholder="nome@instituicao.com.br" autoComplete="email" required />
      </label>
      <label className="checkout-field">
        <span>Telefone / WhatsApp <b>*</b></span>
        <input type="tel" value={form.phone} onChange={(event) => updateForm("phone", maskPhone(event.target.value))} placeholder="(11) 99999-9999" inputMode="numeric" maxLength={16} autoComplete="tel" required />
      </label>
      <div className="checkout-form-divider"><LockKeyhole size={16} /> Acesso inicial do responsável</div>
      <label className="checkout-field">
        <span>Crie uma senha <b>*</b></span>
        <input type="password" minLength={8} value={form.password} onChange={(event) => updateForm("password", event.target.value)} placeholder="Mínimo de 8 caracteres" autoComplete="new-password" required />
      </label>
      <label className="checkout-field">
        <span>Confirme a senha <b>*</b></span>
        <input type="password" minLength={8} value={form.confirmPassword} onChange={(event) => updateForm("confirmPassword", event.target.value)} placeholder="Repita a senha" autoComplete="new-password" required />
      </label>
      <p className="checkout-inline-note"><ShieldCheck size={15} /> Os dados de acesso serão utilizados para configurar o primeiro usuário administrador da instituição.</p>
    </div>
  );

  const renderFlexEstimate = () => (
    <div className="checkout-flex-estimate">
      <div className="checkout-flex-cycle">
        <span>Periodicidade</span>
        <div>
          <button type="button" className={flexCycle === "mensal" ? "active" : ""} onClick={() => setFlexCycle("mensal")}>Mensal</button>
          <button type="button" className={flexCycle === "anual" ? "active" : ""} onClick={() => setFlexCycle("anual")}>Anual <small>10% OFF</small></button>
        </div>
      </div>
      <span className="checkout-flex-estimate-label">ESTIMATIVA {flexCycle === "anual" ? "ANUAL" : "MENSAL"}</span>
      <strong className="checkout-flex-estimate-total">{formatMoney(flexCycle === "anual" ? flexEstimate.annualEquivalent : flexEstimate.monthly)}<small> / mês</small></strong>
      {flexCycle === "anual" && <div className="checkout-flex-estimate-annual">Total estimado anual <b>{formatMoney(flexEstimate.annualTotal)}</b></div>}
      <div className="checkout-flex-estimate-items">
        <div><span>Licença base</span><b>{formatMoney(flexEstimate.base)}</b></div>
        <div><span>Alunos × módulos</span><b>{formatMoney(flexEstimate.studentsValue)}</b></div>
        <div><span>{flexEstimate.additionalUsers} usuários adicionais</span><b>{formatMoney(flexEstimate.usersValue)}</b></div>
        <div><span>Armazenamento ({storageCapacity} GB)</span><b>{formatMoney(flexEstimate.storageValue)}</b></div>
        <div><span>Recursos adicionais</span><b>{formatMoney(flexEstimate.featuresValue)}</b></div>
        {flexCycle === "anual" && <div className="checkout-flex-discount"><span>Desconto anual (10%)</span><b>− {formatMoney(flexEstimate.annualDiscount)}</b></div>}
      </div>
      {capacityPolicy === "charge" && <div className="checkout-flex-overage-note">Após o limite: {formatMoney(flexEstimate.studentRate)} por aluno/mês (conforme módulos) e R$ 4,90 por usuário administrativo/professor adicional.</div>}
      {capacityPolicy === "block" && <div className="checkout-flex-overage-note">Ao atingir os limites, novos cadastros de alunos e usuários administrativos/professores serão bloqueados até a ampliação da capacidade.</div>}
      <div className="checkout-flex-estimate-foot"><Sparkles size={14} /> Simulação ilustrativa. O desconto anual é aplicado sobre a mensalidade estimada completa. A proposta comercial poderá ajustar os valores.</div>
    </div>
  );

  const renderFixedEstimate = () => (
    <div className="checkout-flex-estimate">
      <div className="checkout-flex-cycle">
        <span>Periodicidade</span>
        <div>
          <button type="button" className={fixedCycle === "mensal" ? "active" : ""} onClick={() => setFixedCycle("mensal")}>Mensal</button>
          <button type="button" className={fixedCycle === "anual" ? "active" : ""} onClick={() => setFixedCycle("anual")}>Anual <small>10% OFF</small></button>
        </div>
      </div>
      <span className="checkout-flex-estimate-label">{fixedCycle === "anual" ? "ESTIMATIVA ANUAL" : "ESTIMATIVA MENSAL"}</span>
      <strong className="checkout-flex-estimate-total">{formatMoney(fixedCycle === "anual" ? fixedAnnualEquivalent : (monthlyPrice ?? 0))}<small> / mês</small></strong>
      {fixedCycle === "anual" && <div className="checkout-flex-estimate-annual"><span>Total estimado anual</span><b>{formatMoney(fixedAnnualTotal)}</b></div>}
      <div className="checkout-flex-estimate-items">
        <div><span>Licença EVE {planName}</span><b>{formatMoney(monthlyPrice ?? 0)} / mês</b></div>
        {allowOverages && <div><span>Alunos e usuários excedentes</span><b>Conforme uso</b></div>}
        {allowOverages && fixedExtraStorage !== "Nenhum" && <div><span>Armazenamento extra ({fixedExtraStorage})</span><b>{formatMoney(fixedStoragePrice)} / mês</b></div>}
        {fixedCycle === "anual" && <div className="checkout-flex-discount"><span>Desconto anual (10%)</span><b>− {formatMoney(fixedAnnualDiscountMonthly)} / mês</b></div>}
      </div>
      <div className="checkout-flex-estimate-foot"><Sparkles size={14} /> O desconto anual de 10% é aplicado sobre a licença do plano. Adicionais variáveis ou pacotes ativados são cobrados separadamente.</div>
    </div>
  );

  const renderSummary = () => (
    <div className="checkout-review-layout">
      <div className="checkout-review-main">
        <div className="checkout-review-block">
          <h4><Building2 size={16} /> Instituição</h4>
          <p><strong>{form.tradeName || form.legalName || "Nome da instituição"}</strong></p>
          <span>{form.legalName || "Razão social não informada"}</span>
          <span>{`${form.address}, ${form.addressNumber}${form.complement ? ` - ${form.complement}` : ""} · ${form.neighborhood} · ${form.city} / ${form.state}`}</span>
          <span>CEP {form.cep} · CNPJ {form.cnpj}</span>
        </div>
        <div className="checkout-review-block">
          <h4><UsersRound size={16} /> Responsável</h4>
          <p><strong>{form.responsibleName || "Responsável pela contratação"}</strong></p>
          <span>{form.email || "E-mail não informado"}</span>
          <span>{form.phone || "Telefone não informado"}</span>
        </div>
        {isFlex ? (
          <div className="checkout-review-block">
            <h4><Layers3 size={16} /> Configuração EVE Flex</h4>
            <p><strong>{selectedModules.length} módulos selecionados</strong></p>
            <span>{selectedModules.join(", ")}</span>
            {selectedFeatures.length > 0 && <span>Adicionais: {selectedFeatures.join(", ")}</span>}
            <span>{Number(studentCapacity).toLocaleString("pt-BR")} alunos · {userCapacity} usuários administrativos/professores · {storageCapacity} GB</span>
            <span>Ao atingir o limite: {capacityPolicy === "charge" ? "cobrança automática de excedentes" : "bloquear novos cadastros"}</span>
          </div>
        ) : renderFixedAddons()}
      </div>
      <aside className="checkout-review-total">
        <span>Resumo da contratação</span>
        <strong>{isFlex ? "EVE Flex" : `EVE ${planName}`}</strong>
        <div><span>Periodicidade</span><b>{(isFlex ? flexCycle : fixedCycle) === "anual" ? "Anual" : "Mensal"}</b></div>
        <div><span>{(isFlex ? flexCycle : fixedCycle) === "anual" ? "Licença anual" : "Licença mensal"}</span><b>{priceLabel}</b></div>
        {!isFlex && allowOverages && <>
          {fixedExtraStorage !== "Nenhum" && <div><span>Armazenamento quando ativado</span><b>{formatMoney(fixedStoragePrice)} / mês</b></div>}
          <div><span>Alunos e usuários excedentes</span><b>Conforme uso</b></div>
        </>}
        {!isFlex && !allowOverages && <small>Adicionais automáticos não autorizados.</small>}
        {!isFlex && fixedCycle === "anual" && <>
          <div><span>Economia anual com desconto</span><b>{formatMoney(fixedAnnualDiscountTotal)}</b></div>
          <small>Desconto aplicado à licença anual. Adicionais variáveis ou pacotes ativados posteriormente são discriminados separadamente.</small>
        </>}
        {isFlex && <small>Estimativa baseada nos itens selecionados. O preço final será confirmado na proposta comercial.</small>}
      </aside>
    </div>
  );

  const renderPayment = () => (
    <div className="checkout-payment-layout">
      <div className="checkout-payment-main">
        <div className="checkout-payment-options" role="group" aria-label="Forma de pagamento">
          <button type="button" className={paymentMethod === "card" ? "selected" : ""} onClick={() => setPaymentMethod("card")}><CreditCard size={19} /><span>Cartão</span><small>Crédito</small></button>
          <button type="button" className={paymentMethod === "pix" ? "selected" : ""} onClick={() => setPaymentMethod("pix")}><QrCode size={19} /><span>PIX</span><small>À vista</small></button>
          <button type="button" className={paymentMethod === "boleto" ? "selected" : ""} onClick={() => setPaymentMethod("boleto")}><Wallet size={19} /><span>Boleto</span><small>À vista</small></button>
        </div>
        {paymentMethod === "card" && isFlex && <div className="checkout-flex-payment-note"><CreditCard size={17} /><span>O cartão será cadastrado com segurança depois da aprovação da proposta. Nenhum dado do cartão é solicitado nesta etapa.</span></div>}
        {paymentMethod === "card" && !isFlex && <div className="checkout-card-form">
          <label className="checkout-field checkout-field-full"><span>Nome impresso no cartão <b>*</b></span><input value={cardholder} onChange={(event) => setCardholder(event.target.value)} placeholder="Como aparece no cartão" autoComplete="cc-name" required /></label>
          <label className="checkout-field checkout-field-full"><span>Número do cartão <b>*</b></span><div className="checkout-input-with-icon"><CreditCard size={17} /><input value={cardNumber} onChange={(event) => setCardNumber(maskCardNumber(event.target.value))} placeholder="0000 0000 0000 0000" inputMode="numeric" autoComplete="cc-number" maxLength={23} required /></div></label>
          <div className="checkout-fields-grid checkout-card-bottom">
            <label className="checkout-field"><span>Validade <b>*</b></span><input value={cardExpiry} onChange={(event) => setCardExpiry(maskExpiry(event.target.value))} placeholder="MM/AA" inputMode="numeric" autoComplete="cc-exp" maxLength={5} required /></label>
            <label className="checkout-field"><span>CVV <b>*</b></span><input value={cardCvv} onChange={(event) => setCardCvv(onlyDigits(event.target.value, 4))} placeholder="123" inputMode="numeric" autoComplete="cc-csc" maxLength={4} required /></label>
          </div>
          <p className="checkout-inline-note"><LockKeyhole size={15} /> Prévia visual. Na integração real, os dados serão capturados por campos seguros do provedor, sem trafegar pela API do EVE.</p>
        </div>}
        {paymentMethod === "pix" && <div className="checkout-alternative-payment">
          <div className="checkout-qr-placeholder"><QrCode size={94} /><span>QR CODE PIX</span></div>
          <div><h4>Pagamento via PIX</h4><p>O QR Code e o código copia e cola serão gerados pelo provedor quando a integração de pagamentos for ativada.</p><div className="checkout-copy-placeholder">Código PIX será exibido aqui</div></div>
        </div>}
        {paymentMethod === "boleto" && <div className="checkout-alternative-payment checkout-boleto-preview">
          <div className="checkout-barcode"><span /></div>
          <div><h4>Boleto bancário</h4><p>O boleto será gerado com os dados da instituição e ficará disponível para download após a integração.</p><div className="checkout-copy-placeholder">Linha digitável será exibida aqui</div></div>
        </div>}
        {isFlex && <div className="checkout-flex-payment-note"><Sparkles size={17} /><span>Você está indicando sua preferência de pagamento. Como o EVE Flex é personalizado, a cobrança só será disponibilizada depois da aprovação da proposta.</span></div>}
      </div>
      <aside className="checkout-review-total checkout-payment-total">
        <span>Você está contratando</span>
        <strong>{isFlex ? "EVE Flex" : `EVE ${planName}`}</strong>
        <div><span>Plano</span><b>{isFlex ? "Personalizado" : planName}</b></div>
        <div><span>Ciclo</span><b>{(isFlex ? flexCycle : fixedCycle) === "anual" ? "Anual" : "Mensal"}</b></div>
        <div><span>Pagamento</span><b>{paymentMethod === "card" ? "Cartão" : paymentMethod === "pix" ? "PIX" : "Boleto"}</b></div>
        {isFlex ? <>
          <div><span>Alunos × módulos</span><b>{formatMoney(flexEstimate.studentsValue)}</b></div>
          <div><span>Usuários extras</span><b>{formatMoney(flexEstimate.usersValue)}</b></div>
          <div><span>Armazenamento</span><b>{formatMoney(flexEstimate.storageValue)}</b></div>
          {flexCycle === "anual" && <div><span>Desconto anual (10%)</span><b>− {formatMoney(flexEstimate.annualDiscount)}</b></div>}
          <div className="checkout-total-line"><span>Estimativa mensal</span><b>{priceLabel}</b></div>
          {flexCycle === "anual" && <div><span>Total anual estimado</span><b>{formatMoney(flexEstimate.annualTotal)}</b></div>}
          <small>Limite de capacidade: {capacityPolicy === "charge" ? "excedentes cobrados automaticamente" : "novos cadastros bloqueados ao atingir o limite"}.</small>
        </> : <>
          <div className="checkout-total-line"><span>{fixedCycle === "anual" ? "Total anual" : "Total mensal"}</span><b>{priceLabel}</b></div>
          {fixedCycle === "anual" && <div><span>Economia no ano (10%)</span><b>− {formatMoney(fixedAnnualDiscountTotal)}</b></div>}
          {allowOverages && <small>Alunos e usuários excedentes serão cobrados conforme o uso. {fixedExtraStorage !== "Nenhum" ? `O pacote de ${fixedExtraStorage} só será cobrado quando ativado ao atingir o limite.` : "Nenhum pacote automático de armazenamento foi selecionado."}</small>}
        </>}
        <small>{isFlex ? "Estimativa demonstrativa, sujeita à proposta comercial." : "Nenhuma cobrança será realizada nesta prévia."}</small>
      </aside>
    </div>
  );

  const stepTitle = isFlex
    ? ["Escolha os módulos", "Defina a capacidade", "Dados da instituição", "Responsável pela contratação", "Revise sua configuração", "Preferência de pagamento"][step]
    : ["Vamos conhecer sua instituição", "Quem será o responsável?", "Confira os dados da contratação", "Escolha como deseja pagar"][step];

  return (
    <div className="checkout-overlay" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="checkout-modal" role="dialog" aria-modal="true" aria-labelledby="checkout-title">
        <header className="checkout-modal-header">
          <div className="checkout-brand"><span className="checkout-brand-icon"><GraduationCap size={20} /></span><div><strong>EVE</strong><small>Contratação da plataforma</small></div></div>
          <div className="checkout-header-security"><ShieldCheck size={15} /> Ambiente de contratação</div>
          <button type="button" className="checkout-close" onClick={onClose} aria-label="Fechar contratação"><X size={20} /></button>
        </header>

        {finished ? (
          <div className="checkout-finished">
            <div className="checkout-finished-icon"><BadgeCheck size={42} /></div>
            <span className="checkout-eyebrow">PRÉVIA DO CHECKOUT CONCLUÍDA</span>
            <h2>{isFlex ? "Sua configuração está pronta!" : "Sua contratação está preenchida!"}</h2>
            <p>{isFlex ? "A solicitação de proposta foi simulada. Na versão conectada, nossa equipe receberá sua configuração e retornará com as condições comerciais." : "O fluxo de contratação foi concluído em modo de demonstração. Nenhum pagamento foi enviado ou processado."}</p>
            <div className="checkout-finished-summary"><strong>{isFlex ? "EVE Flex" : `EVE ${planName}`}</strong><span>{form.tradeName || form.legalName || "Sua instituição"}</span><span>{paymentMethod === "card" ? "Cartão" : paymentMethod === "pix" ? "PIX" : "Boleto"} · {(isFlex ? flexCycle : fixedCycle) === "anual" ? "Anual" : "Mensal"}</span></div>
            <button type="button" className="checkout-primary-button" onClick={onClose}>Voltar para os planos <ArrowRight size={17} /></button>
          </div>
        ) : (
          <div className={`checkout-modal-body ${isFlex ? "checkout-modal-body-flex" : ""}`}>
            <aside className={`checkout-sidebar ${isFlex ? "checkout-sidebar-flex" : "checkout-sidebar-pricing"}`}>
              <div className="checkout-plan-chip"><span>{isFlex ? <Sparkles size={17} /> : <GraduationCap size={17} />}</span><div><small>PLANO SELECIONADO</small><strong>{isFlex ? "EVE Flex" : `EVE ${planName}`}</strong></div></div>
              {isFlex ? renderFlexEstimate() : <>
                {renderFixedEstimate()}
                <div className="checkout-sidebar-includes"><small>INCLUSO NO PLANO</small>
                  <span><GraduationCap size={15} /> Até {fixedLimits.students.toLocaleString("pt-BR")} alunos</span>
                  <span><UsersRound size={15} /> Até {fixedLimits.users} usuários</span>
                  <span><HardDrive size={15} /> {fixedLimits.storage} GB de espaço</span>
                </div>
                <div className="checkout-sidebar-help"><LockKeyhole size={16} /><span>Seus dados são utilizados somente para preparar a contratação.</span></div>
              </>}
            </aside>

            <div className="checkout-main-content">
              <div className="checkout-stepper">{steps.map((label, index) => <div className={`checkout-step ${index === step ? "active" : ""} ${index < step ? "completed" : ""}`} key={label}><span>{index < step ? <Check size={14} /> : index + 1}</span><small>{label}</small>{index < steps.length - 1 && <i />}</div>)}</div>
              <div className="checkout-step-heading"><span className="checkout-eyebrow">ETAPA {step + 1} DE {steps.length}</span><h2 id="checkout-title">{stepTitle}</h2><p>{step === paymentStep ? "Selecione a forma de pagamento para visualizar a experiência de finalização." : isFlex && step === 0 ? "Escolha os módulos e recursos que sua instituição deseja contratar." : isFlex && step === 1 ? "Ajuste a capacidade e acompanhe a estimativa na lateral." : "Preencha as informações para preparar a contratação do EVE."}</p></div>

              {isFlex && step === 0 && <form className="checkout-step-form" onSubmit={handleStepSubmit}>
                <div className="checkout-module-grid">{moduleOptions.map((module) => <label className={`checkout-module-option ${selectedModules.includes(module.name) ? "checked" : ""}`} key={module.name}><input type="checkbox" checked={selectedModules.includes(module.name)} onChange={() => toggleItem(module.name, selectedModules, setSelectedModules)} /><span className="checkout-module-check"><Check size={13} /></span><strong>{module.name}</strong><small>{module.description}<em>{formatMoney(FLEX_MODULE_RATE[module.name] ?? 0)} por aluno/mês</em></small></label>)}</div>
                <div className="checkout-selection-footer"><span>{selectedModules.length} de {moduleOptions.length} módulos selecionados</span><span>A seleção altera a tarifa por aluno na estimativa.</span></div>
                <div className="checkout-form-actions"><button type="button" className="checkout-text-button" onClick={onClose}>Cancelar</button><button type="submit" className="checkout-primary-button" disabled={selectedModules.length === 0}>Continuar <ArrowRight size={17} /></button></div>
              </form>}

              {isFlex && step === 1 && <form className="checkout-step-form" onSubmit={handleStepSubmit}>
                <div className="checkout-capacity-grid">
                  <label className="checkout-capacity-card"><GraduationCap size={21} /><span>Alunos ativos</span><strong><input type="text" inputMode="numeric" pattern="[0-9]+" value={studentCapacity} onChange={(event) => setStudentCapacity(onlyDigits(event.target.value, 6))} required /></strong><small>Quantidade máxima de alunos ativos desejada.</small></label>
                  <label className="checkout-capacity-card"><UsersRound size={21} /><span>Usuários administrativos/Professores</span><strong><input type="text" inputMode="numeric" pattern="[0-9]+" value={userCapacity} onChange={(event) => setUserCapacity(onlyDigits(event.target.value, 4))} required /></strong><small>Defina quantas pessoas terão acesso administrativo ou docente; excedentes podem gerar cobrança ou bloqueio conforme sua escolha.</small></label>
                  <label className="checkout-capacity-card"><HardDrive size={21} /><span>Armazenamento total</span><strong><select value={storageCapacity} onChange={(event) => setStorageCapacity(event.target.value)}>{STORAGE_OPTIONS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</select></strong><small>Pacotes acima de 10 GB são somados à estimativa.</small></label>
                </div>
                <section className="checkout-capacity-policy">
                  <div className="checkout-capacity-policy-heading">
                    <h4>O que deve acontecer quando a instituição atingir esses limites?</h4>
                    <p>Esta preferência vale tanto para alunos quanto para usuários administrativos/professores.</p>
                  </div>
                  <div className="checkout-capacity-policy-options">
                    <label className={capacityPolicy === "charge" ? "selected" : ""}>
                      <input type="radio" name="capacityPolicy" value="charge" checked={capacityPolicy === "charge"} onChange={() => setCapacityPolicy("charge")} />
                      <span><strong>Cobrar excedentes automaticamente</strong><small>Permite continuar cadastrando. Alunos excedentes serão cobrados conforme os módulos escolhidos; cada usuário administrativo/professor excedente custa R$ 4,90/mês.</small></span>
                    </label>
                    <label className={capacityPolicy === "block" ? "selected" : ""}>
                      <input type="radio" name="capacityPolicy" value="block" checked={capacityPolicy === "block"} onChange={() => setCapacityPolicy("block")} />
                      <span><strong>Bloquear novos cadastros</strong><small>Ao atingir o limite, o EVE impede novos cadastros de alunos e usuários administrativos/professores até que a capacidade seja ampliada.</small></span>
                    </label>
                  </div>
                </section>
                <div className="checkout-flex-options"><h4>Recursos adicionais desejados</h4><div className="checkout-feature-grid">{FLEX_FEATURES.map((feature) => <label key={feature.name}><input type="checkbox" checked={selectedFeatures.includes(feature.name)} onChange={() => toggleItem(feature.name, selectedFeatures, setSelectedFeatures)} /><span>{feature.name}<small>{formatMoney(feature.price)} / mês</small></span></label>)}</div></div>
                <div className="checkout-form-actions"><button type="button" className="checkout-back-button" onClick={() => setStep(0)}><ArrowLeft size={16} /> Voltar</button><button type="submit" className="checkout-primary-button" disabled={Number(studentCapacity) < 1 || Number(userCapacity) < 1}>Continuar <ArrowRight size={17} /></button></div>
              </form>}

              {institutionStep && <form className="checkout-step-form" onSubmit={handleStepSubmit}>{renderInstitution()}<div className="checkout-form-actions"><button type="button" className="checkout-back-button" onClick={() => setStep(step - 1)}><ArrowLeft size={16} /> Voltar</button><button type="submit" className="checkout-primary-button">Continuar <ArrowRight size={17} /></button></div></form>}
              {responsibleStep && <form className="checkout-step-form" onSubmit={handleStepSubmit}>{renderResponsible()}<div className="checkout-form-actions"><button type="button" className="checkout-back-button" onClick={() => setStep(step - 1)}><ArrowLeft size={16} /> Voltar</button><button type="submit" className="checkout-primary-button">Continuar <ArrowRight size={17} /></button></div></form>}
              {reviewStep && <form className="checkout-step-form" onSubmit={handleStepSubmit}>{renderSummary()}<label className="checkout-terms-check"><input type="checkbox" checked={reviewConfirmed} onChange={(event) => setReviewConfirmed(event.target.checked)} required /><span>Confirmo que revisei os dados da instituição, do responsável e do plano selecionado.</span></label><div className="checkout-form-actions"><button type="button" className="checkout-back-button" onClick={() => setStep(step - 1)}><ArrowLeft size={16} /> Voltar</button><button type="submit" className="checkout-primary-button" disabled={!reviewConfirmed}>Ir para pagamento <ArrowRight size={17} /></button></div></form>}
              {step === paymentStep && <form className="checkout-step-form" onSubmit={finishPreview}>{renderPayment()}<label className="checkout-terms-check"><input type="checkbox" checked={acceptedTerms} onChange={(event) => setAcceptedTerms(event.target.checked)} required /><span>Confirmo os dados e aceito os termos comerciais e a política de privacidade do EVE.</span></label><div className="checkout-form-actions"><button type="button" className="checkout-back-button" onClick={() => setStep(step - 1)}><ArrowLeft size={16} /> Voltar</button><button type="submit" className="checkout-primary-button" disabled={!acceptedTerms || (!isFlex && paymentMethod === "card" && (!cardholder.trim() || !isValidCardNumber(cardNumber) || !/^((0[1-9])|(1[0-2]))\/\d{2}$/.test(cardExpiry) || ![3, 4].includes(onlyDigits(cardCvv).length)))}>{isFlex ? "Enviar configuração" : "Finalizar contratação"} <ArrowRight size={17} /></button></div><p className="checkout-demo-disclaimer">Demonstração de interface: nenhum dado será enviado e nenhuma cobrança será realizada.</p></form>}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

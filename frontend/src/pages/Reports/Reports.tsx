import "./Reports.css";

import { useState, type FormEvent } from "react";
import {
    Activity,
    BarChart3,
    BookOpen,
    BrainCircuit,
    CalendarCheck2,
    Clock3,
    FileText,
    GraduationCap,
    MessageCircle,
    Mic,
    Plus,
    Search,
    Send,
    Sparkles,
    TrendingUp,
    TriangleAlert,
    Users,
} from "lucide-react";

import eveRobot from "../../assets/Adesivo 3D da Robô EVE.png";
import ReportsWaves from "./components/ReportsWaves";

interface ChatMessage {
    id: number;
    role: "assistant" | "user";
    content: string;
    time: string;
}

const suggestions = [
    {
        title: "Média geral dos alunos",
        description: "Calcule a média da escola, por turma ou disciplina.",
        question: "Qual é a média geral dos alunos?",
        icon: BarChart3,
        tone: "violet",
    },
    {
        title: "Alunos em risco",
        description: "Identifique alunos com baixo desempenho.",
        question: "Quais alunos precisam de atenção?",
        icon: TriangleAlert,
        tone: "rose",
    },
    {
        title: "Evolução das notas",
        description: "Analise a progressão das notas por bimestre.",
        question: "Como está a evolução das notas?",
        icon: TrendingUp,
        tone: "blue",
    },
    {
        title: "Desempenho por turma",
        description: "Compare o desempenho entre as turmas.",
        question: "Quais turmas possuem melhor desempenho?",
        icon: Users,
        tone: "green",
    },
    {
        title: "Frequência escolar",
        description: "Veja a taxa de presença dos alunos.",
        question: "Como está a frequência dos alunos?",
        icon: CalendarCheck2,
        tone: "amber",
    },
    {
        title: "Resumo de desempenho",
        description: "Gere um relatório com os principais indicadores.",
        question: "Gere um resumo do desempenho acadêmico.",
        icon: FileText,
        tone: "purple",
    },
    {
        title: "Disciplinas com dificuldade",
        description: "Encontre disciplinas que precisam de atenção.",
        question: "Quais disciplinas apresentam maior dificuldade?",
        icon: BookOpen,
        tone: "cyan",
    },
    {
        title: "Alunos matriculados",
        description: "Consulte a distribuição das matrículas.",
        question: "Quantos alunos estão matriculados?",
        icon: GraduationCap,
        tone: "indigo",
    },
    {
        title: "Indicadores da escola",
        description: "Veja os principais pontos de atenção.",
        question: "Quais indicadores merecem atenção?",
        icon: Activity,
        tone: "teal",
    },
];

const historyGroups = [
    {
        label: "Hoje",
        items: [
            { title: "Média geral dos alunos", time: "10:24", question: suggestions[0].question },
            { title: "Alunos em risco acadêmico", time: "09:47", question: suggestions[1].question },
            { title: "Evolução das notas", time: "09:31", question: suggestions[2].question },
        ],
    },
    {
        label: "Ontem",
        items: [
            { title: "Desempenho por turma", time: "15:20", question: suggestions[3].question },
            { title: "Frequência mensal", time: "14:05", question: suggestions[4].question },
            { title: "Ranking de alunos", time: "11:12", question: suggestions[5].question },
        ],
    },
    {
        label: "Últimos 7 dias",
        items: [
            { title: "Disciplinas com maior dificuldade", time: "27/10", question: suggestions[6].question },
            { title: "Relatório de matrículas", time: "26/10", question: suggestions[7].question },
            { title: "Visão geral da escola", time: "25/10", question: suggestions[8].question },
        ],
    },
];

const getDemoResponse = (question: string) => {
    const normalizedQuestion = question.toLocaleLowerCase("pt-BR");

    if (normalizedQuestion.includes("média")) {
        return "Esta análise poderá mostrar a média geral dos alunos e comparar os resultados entre turmas e disciplinas. Nesta demonstração, nenhuma informação real está sendo consultada.";
    }

    if (normalizedQuestion.includes("turma")) {
        return "O relatório poderá comparar médias, evolução das notas e indicadores de aprovação por turma. A conexão com os dados reais será implementada posteriormente.";
    }

    if (
        normalizedQuestion.includes("atenção") ||
        normalizedQuestion.includes("dificuldade") ||
        normalizedQuestion.includes("risco")
    ) {
        return "Esta análise poderá ajudar a identificar alunos e disciplinas que precisam de acompanhamento pedagógico. Nenhum dado real está sendo consultado nesta demonstração.";
    }

    if (normalizedQuestion.includes("frequência")) {
        return "O relatório poderá apresentar índices de presença e faltas recorrentes. A integração com o módulo de Presenças será feita futuramente.";
    }

    if (
        normalizedQuestion.includes("matriculados") ||
        normalizedQuestion.includes("matrícula")
    ) {
        return "O assistente poderá consultar matrículas e apresentar a distribuição por curso e turma após a integração com os dados do EVE.";
    }

    return "O Assistente Acadêmico poderá analisar esse assunto usando informações de alunos, turmas, disciplinas, notas e frequência. Por enquanto, esta é uma resposta demonstrativa, sem acesso aos dados reais.";
};

const Reports = () => {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState("");
    const [historySearch, setHistorySearch] = useState("");
    const [showAllSuggestions, setShowAllSuggestions] = useState(false);

    const sendQuestion = (question: string) => {
        const now = new Date().toLocaleTimeString("pt-BR", {
            hour: "2-digit",
            minute: "2-digit",
        });

        const userMessage: ChatMessage = {
            id: Date.now(),
            role: "user",
            content: question,
            time: now,
        };

        const assistantMessage: ChatMessage = {
            id: Date.now() + 1,
            role: "assistant",
            content: getDemoResponse(question),
            time: now,
        };

        setMessages((previous) => [
            ...previous,
            userMessage,
            assistantMessage,
        ]);
        setInput("");
    };

    const handleSend = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const question = input.trim();

        if (question) {
            sendQuestion(question);
        }
    };

    const handleNewConversation = () => {
        setMessages([]);
        setInput("");
    };

    const filteredHistoryGroups = historyGroups
        .map((group) => ({
            ...group,
            items: group.items.filter((item) =>
                item.title.toLocaleLowerCase("pt-BR").includes(
                    historySearch.trim().toLocaleLowerCase("pt-BR"),
                ),
            ),
        }))
        .filter((group) => group.items.length > 0);

    return (
        <main className="reports-assistant">
            <header className="reports-assistant-header">
                <div className="reports-assistant-heading">
                    <div className="reports-assistant-heading-icon">
                        <BrainCircuit size={23} />
                    </div>

                    <div>
                        <span className="reports-assistant-eyebrow">
                            INTELIGÊNCIA ACADÊMICA
                        </span>
                        <h1>Assistente de Relatórios</h1>
                        <p>
                            Analise dados, gere relatórios e obtenha insights
                            acadêmicos com a EVE AI.
                        </p>
                    </div>
                </div>

                <div className="reports-assistant-version">
                    <span className="reports-assistant-version-dot" />
                    Versão inicial · Demonstração
                </div>
            </header>

            <section className="reports-assistant-workspace">
                <aside className="reports-history">
                    <div className="reports-history-heading">
                        <div>
                            <MessageCircle size={16} />
                            <strong>Histórico de Conversas</strong>
                        </div>

                        <button
                            type="button"
                            className="reports-history-new"
                            onClick={handleNewConversation}
                            aria-label="Iniciar nova conversa"
                        >
                            <Plus size={14} />
                            Nova
                        </button>
                    </div>

                    <label className="reports-history-search">
                        <Search size={15} />
                        <input
                            type="search"
                            value={historySearch}
                            onChange={(event) => setHistorySearch(event.target.value)}
                            placeholder="Buscar conversas..."
                            aria-label="Buscar conversas"
                        />
                    </label>

                    <div className="reports-history-list">
                        {filteredHistoryGroups.length > 0 ? (
                            filteredHistoryGroups.map((group) => (
                                <section className="reports-history-group" key={group.label}>
                                    <h2>{group.label}</h2>
                                    {group.items.map((item) => (
                                        <button
                                            type="button"
                                            className="reports-history-item"
                                            key={item.title}
                                            onClick={() => sendQuestion(item.question)}
                                            title="Repetir esta pergunta demonstrativa"
                                        >
                                            <MessageCircle size={13} />
                                            <span>{item.title}</span>
                                            <time>{item.time}</time>
                                        </button>
                                    ))}
                                </section>
                            ))
                        ) : (
                            <p className="reports-history-empty">
                                Nenhuma conversa encontrada.
                            </p>
                        )}
                    </div>
                </aside>

                <section className="reports-assistant-main">
                    {messages.length === 0 ? (
                        <>
                            <section className="reports-assistant-hero">
                                <ReportsWaves />
                                <div className="reports-assistant-hero-glow" />
                                <div className="reports-assistant-robot-halo" aria-hidden="true" />
                                <img
                                    src={eveRobot}
                                    alt="Robô EVE, assistente acadêmica"
                                    className="reports-assistant-robot"
                                />
                                <div className="reports-assistant-hero-copy">
                                    <span className="reports-assistant-hero-kicker">
                                        SUA ASSISTENTE ACADÊMICA
                                    </span>
                                    <h2>Olá, Raphael! <span aria-hidden="true">👋</span></h2>
                                    <p className="reports-assistant-hero-lead">
                                        Sou a EVE AI, sua assistente acadêmica.
                                    </p>
                                    <p>
                                        Posso analisar dados da sua instituição,
                                        gerar relatórios e ajudar a encontrar
                                        insights sobre alunos, turmas, notas e
                                        muito mais.
                                    </p>
                                </div>
                                <Sparkles className="reports-assistant-hero-sparkle" size={20} />
                            </section>

                            <section className="reports-assistant-suggestions">
                                <div className="reports-assistant-suggestions-heading">
                                    <div>
                                        <Sparkles size={16} />
                                        <h2>Sugestões de perguntas</h2>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => setShowAllSuggestions((value) => !value)}
                                    >
                                        {showAllSuggestions ? "Mostrar menos" : "Ver mais sugestões"}
                                        <span aria-hidden="true">→</span>
                                    </button>
                                </div>

                                <div className="reports-assistant-suggestions-grid">
                                    {suggestions
                                        .slice(0, showAllSuggestions ? suggestions.length : 6)
                                        .map((suggestion) => {
                                            const Icon = suggestion.icon;

                                            return (
                                                <button
                                                    type="button"
                                                    key={suggestion.title}
                                                    className={`reports-assistant-suggestion tone-${suggestion.tone}`}
                                                    onClick={() => sendQuestion(suggestion.question)}
                                                >
                                                    <Icon size={38} strokeWidth={1.8} />
                                                    <strong>{suggestion.title}</strong>
                                                    <span>{suggestion.description}</span>
                                                </button>
                                            );
                                        })}
                                </div>
                            </section>
                        </>
                    ) : (
                        <div className="reports-assistant-chat-content" aria-live="polite">
                            {messages.map((message) => (
                                <article
                                    key={message.id}
                                    className={`reports-assistant-message reports-assistant-message-${message.role}`}
                                >
                                    {message.role === "assistant" && (
                                        <div className="reports-assistant-message-avatar">
                                            <BrainCircuit size={17} />
                                        </div>
                                    )}
                                    <div className="reports-assistant-message-body">
                                        <div className="reports-assistant-message-meta">
                                            <strong>
                                                {message.role === "assistant" ? "EVE AI" : "Você"}
                                            </strong>
                                            <time>{message.time}</time>
                                        </div>
                                        <p>{message.content}</p>
                                    </div>
                                </article>
                            ))}
                            <div className="reports-assistant-demo-note">
                                <Clock3 size={13} />
                                Resposta demonstrativa; nenhum dado real foi consultado.
                            </div>
                        </div>
                    )}

                    <form className="reports-assistant-composer" onSubmit={handleSend}>
                        <div className="reports-assistant-composer-top">
                            <div className="reports-assistant-mode-tabs">
                                <span className="active"><MessageCircle size={13} />Texto</span>
                                <span className="disabled"><Mic size={13} />Voz</span>
                            </div>
                            <span className="reports-assistant-ready">
                                <span /> Assistente disponível
                            </span>
                        </div>

                        <textarea
                            value={input}
                            onChange={(event) => setInput(event.target.value)}
                            placeholder="Pergunte sobre alunos, turmas, notas, frequência ou indicadores..."
                            rows={2}
                            aria-label="Digite sua pergunta"
                            onKeyDown={(event) => {
                                if (event.key === "Enter" && !event.shiftKey) {
                                    event.preventDefault();
                                    event.currentTarget.form?.requestSubmit();
                                }
                            }}
                        />

                        <div className="reports-assistant-composer-footer">
                            <span className="reports-assistant-demo-label">
                                <Clock3 size={13} /> Respostas demonstrativas
                            </span>
                            <span className="reports-assistant-composer-hint">
                                Enter para enviar · Shift + Enter para nova linha
                            </span>
                            <button
                                type="submit"
                                disabled={!input.trim()}
                                className="reports-assistant-send"
                            >
                                Enviar
                                <Send size={15} />
                            </button>
                        </div>
                    </form>
                </section>
            </section>
        </main>
    );
};

export default Reports;

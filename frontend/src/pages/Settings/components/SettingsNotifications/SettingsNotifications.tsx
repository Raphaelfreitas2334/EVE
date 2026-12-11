import { useState } from "react";
import type { FormEvent } from "react";
import {
    Bell,
    BarChart3,
    CalendarDays,
    Check,
    CheckCircle2,
    Clock3,
    GraduationCap,
    Layers,
    Mail,
    Megaphone,
    Monitor,
    Moon,
    RotateCcw,
    Save,
    Smartphone,
    UsersRound,
} from "lucide-react";

import EveButton from "../../../../components/UI/Button";

import "./SettingsNotifications.css";

const STORAGE_KEY = "eve-notification-preferences";

const weekdays = [
    { id: "mon", label: "Seg" },
    { id: "tue", label: "Ter" },
    { id: "wed", label: "Qua" },
    { id: "thu", label: "Qui" },
    { id: "fri", label: "Sex" },
    { id: "sat", label: "Sáb" },
    { id: "sun", label: "Dom" },
] as const;

type WeekdayId = (typeof weekdays)[number]["id"];

interface NotificationPreferences {
    channels: {
        inApp: boolean;
        email: boolean;
        push: boolean;
    };
    quietHours: {
        enabled: boolean;
        start: string;
        end: string;
        days: WeekdayId[];
    };
    types: {
        attendance: boolean;
        grades: boolean;
        enrollments: boolean;
        academicActivities: boolean;
        administrativeNotices: boolean;
    };
}

type ChannelKey = keyof NotificationPreferences["channels"];
type NotificationTypeKey = keyof NotificationPreferences["types"];

const DEFAULT_PREFERENCES: NotificationPreferences = {
    channels: {
        inApp: true,
        email: true,
        push: false,
    },
    quietHours: {
        enabled: true,
        start: "22:00",
        end: "07:00",
        days: ["mon", "tue", "wed", "thu", "fri"],
    },
    types: {
        attendance: true,
        grades: true,
        enrollments: true,
        academicActivities: true,
        administrativeNotices: true,
    },
};

const createDefaultPreferences = (): NotificationPreferences => ({
    channels: { ...DEFAULT_PREFERENCES.channels },
    quietHours: {
        ...DEFAULT_PREFERENCES.quietHours,
        days: [...DEFAULT_PREFERENCES.quietHours.days],
    },
    types: { ...DEFAULT_PREFERENCES.types },
});

const readPreferences = (): NotificationPreferences => {
    if (typeof window === "undefined") {
        return createDefaultPreferences();
    }

    try {
        const storedValue = window.localStorage.getItem(STORAGE_KEY);
        if (!storedValue) return createDefaultPreferences();

        const stored = JSON.parse(storedValue) as Partial<NotificationPreferences>;

        return {
            channels: {
                ...DEFAULT_PREFERENCES.channels,
                ...stored.channels,
            },
            quietHours: {
                ...DEFAULT_PREFERENCES.quietHours,
                ...stored.quietHours,
                days: Array.isArray(stored.quietHours?.days)
                    ? stored.quietHours.days.filter((day): day is WeekdayId =>
                        weekdays.some((weekday) => weekday.id === day),
                    )
                    : [...DEFAULT_PREFERENCES.quietHours.days],
            },
            types: {
                ...DEFAULT_PREFERENCES.types,
                ...stored.types,
            },
        };
    } catch {
        return createDefaultPreferences();
    }
};

const SettingsNotifications = () => {
    const [preferences, setPreferences] = useState(readPreferences);
    const [hasSavedPreferences, setHasSavedPreferences] = useState(() => {
        try {
            return typeof window !== "undefined" && window.localStorage.getItem(STORAGE_KEY) !== null;
        } catch {
            return false;
        }
    });
    const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
    const [feedback, setFeedback] = useState("");
    const [feedbackIsError, setFeedbackIsError] = useState(false);

    const markChanged = () => {
        setHasUnsavedChanges(true);
        setFeedback("");
        setFeedbackIsError(false);
    };

    const toggleChannel = (key: ChannelKey) => {
        setPreferences((current) => ({
            ...current,
            channels: { ...current.channels, [key]: !current.channels[key] },
        }));
        markChanged();
    };

    const toggleType = (key: NotificationTypeKey) => {
        setPreferences((current) => ({
            ...current,
            types: { ...current.types, [key]: !current.types[key] },
        }));
        markChanged();
    };

    const toggleQuietHours = () => {
        setPreferences((current) => ({
            ...current,
            quietHours: { ...current.quietHours, enabled: !current.quietHours.enabled },
        }));
        markChanged();
    };

    const updateQuietHour = (field: "start" | "end", value: string) => {
        setPreferences((current) => ({
            ...current,
            quietHours: { ...current.quietHours, [field]: value },
        }));
        markChanged();
    };

    const toggleWeekday = (day: WeekdayId) => {
        setPreferences((current) => {
            const isSelected = current.quietHours.days.includes(day);
            return {
                ...current,
                quietHours: {
                    ...current.quietHours,
                    days: isSelected
                        ? current.quietHours.days.filter((selectedDay) => selectedDay !== day)
                        : [...current.quietHours.days, day],
                },
            };
        });
        markChanged();
    };

    const handleRestoreDefaults = () => {
        setPreferences(createDefaultPreferences());
        setHasUnsavedChanges(true);
        setFeedback("Padrões restaurados. Salve para aplicar.");
        setFeedbackIsError(false);
    };

    const handleSave = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
            setHasSavedPreferences(true);
            setHasUnsavedChanges(false);
            setFeedback("Preferências salvas neste navegador. O envio dos alertas depende da integração do serviço.");
            setFeedbackIsError(false);
        } catch {
            setFeedback("Não foi possível salvar as preferências neste navegador.");
            setFeedbackIsError(true);
        }
    };

    const channels = [
        {
            key: "inApp" as const,
            title: "Dentro do EVE",
            description: "Alertas exibidos diretamente no sistema.",
            icon: Monitor,
        },
        {
            key: "email" as const,
            title: "E-mail",
            description: "Alertas enviados ao endereço cadastrado, quando integrado.",
            icon: Mail,
        },
        {
            key: "push" as const,
            title: "Notificações push",
            description: "Alertas no navegador ou dispositivo, quando integrado.",
            icon: Smartphone,
        },
    ];

    const notificationTypes = [
        {
            key: "attendance" as const,
            title: "Frequência e faltas",
            description: "Alertas de faltas e baixa frequência.",
            icon: UsersRound,
        },
        {
            key: "grades" as const,
            title: "Notas e desempenho",
            description: "Publicação de notas e recuperação.",
            icon: BarChart3,
        },
        {
            key: "enrollments" as const,
            title: "Matrículas",
            description: "Novas matrículas e alterações.",
            icon: GraduationCap,
        },
        {
            key: "academicActivities" as const,
            title: "Atividades acadêmicas",
            description: "Turmas, disciplinas e calendário.",
            icon: CalendarDays,
        },
        {
            key: "administrativeNotices" as const,
            title: "Avisos administrativos",
            description: "Comunicados e atualizações do sistema.",
            icon: Megaphone,
        },
    ];

    const statusLabel = hasUnsavedChanges
        ? "Alterações pendentes"
        : hasSavedPreferences
            ? "Salvas localmente"
            : "Padrões locais";

    return (
        <section className="settings-section settings-notifications">
            <header className="settings-section-header">
                <h2>Notificações</h2>
                <p>Gerencie como e quando deseja receber alertas do EVE.</p>
            </header>

            <form onSubmit={handleSave}>
                <div className="settings-card settings-notifications-status">
                    <span className="settings-notifications-status-icon">
                        <CheckCircle2 size={22} />
                    </span>
                    <span className="settings-notifications-status-divider" aria-hidden="true" />
                    <div className="settings-notifications-status-copy">
                        <h3>Notificações configuradas</h3>
                        <p>As preferências são locais; o envio depende da integração do serviço de alertas.</p>
                    </div>
                    <span className={`settings-notifications-status-badge${hasUnsavedChanges ? " is-pending" : ""}`}>
                        <span aria-hidden="true" />
                        {statusLabel}
                    </span>
                </div>

                <div className="settings-notifications-top-grid">
                    <section className="settings-card settings-notifications-card">
                        <div className="settings-card-header settings-card-header-with-icon settings-notifications-card-header">
                            <span className="settings-card-header-icon">
                                <Bell size={19} />
                            </span>
                            <div>
                                <h3>Canais de notificação</h3>
                                <p>Escolha por onde deseja receber os alertas do EVE.</p>
                            </div>
                        </div>

                        <div className="settings-notifications-list">
                            {channels.map(({ key, title, description, icon: Icon }) => (
                                <div className="settings-notifications-row" key={key}>
                                    <span className="settings-notifications-row-icon">
                                        <Icon size={19} />
                                    </span>
                                    <div className="settings-notifications-row-copy">
                                        <strong>{title}</strong>
                                        <small>{description}</small>
                                    </div>
                                    <input
                                        className="settings-notifications-switch"
                                        type="checkbox"
                                        role="switch"
                                        aria-label={title}
                                        checked={preferences.channels[key]}
                                        onChange={() => toggleChannel(key)}
                                    />
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="settings-card settings-notifications-card settings-notifications-quiet-card">
                        <div className="settings-card-header settings-card-header-with-icon settings-notifications-card-header">
                            <span className="settings-card-header-icon">
                                <Moon size={19} />
                            </span>
                            <div>
                                <h3>Horário de silêncio</h3>
                                <p>Pause alertas em horários específicos.</p>
                            </div>
                            <input
                                className="settings-notifications-switch"
                                type="checkbox"
                                role="switch"
                                aria-label="Ativar horário de silêncio"
                                checked={preferences.quietHours.enabled}
                                onChange={toggleQuietHours}
                            />
                        </div>

                        <div className={`settings-notifications-quiet-controls${preferences.quietHours.enabled ? "" : " is-disabled"}`}>
                            <div className="settings-notifications-time-grid">
                                <label className="settings-notifications-time-field">
                                    <span>Início</span>
                                    <span className="settings-notifications-time-input">
                                        <Clock3 size={16} aria-hidden="true" />
                                        <input
                                            type="time"
                                            value={preferences.quietHours.start}
                                            onChange={(event) => updateQuietHour("start", event.currentTarget.value)}
                                            disabled={!preferences.quietHours.enabled}
                                        />
                                    </span>
                                </label>
                                <label className="settings-notifications-time-field">
                                    <span>Término</span>
                                    <span className="settings-notifications-time-input">
                                        <Clock3 size={16} aria-hidden="true" />
                                        <input
                                            type="time"
                                            value={preferences.quietHours.end}
                                            onChange={(event) => updateQuietHour("end", event.currentTarget.value)}
                                            disabled={!preferences.quietHours.enabled}
                                        />
                                    </span>
                                </label>
                            </div>

                            <div className="settings-notifications-days-label">Aplicar em:</div>
                            <div className="settings-notifications-days" role="group" aria-label="Dias do horário de silêncio">
                                {weekdays.map((day) => {
                                    const selected = preferences.quietHours.days.includes(day.id);
                                    return (
                                        <button
                                            className={`settings-notifications-day${selected ? " is-selected" : ""}`}
                                            type="button"
                                            key={day.id}
                                            aria-pressed={selected}
                                            disabled={!preferences.quietHours.enabled}
                                            onClick={() => toggleWeekday(day.id)}
                                        >
                                            {selected && <Check size={14} aria-hidden="true" />}
                                            {day.label}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </section>
                </div>

                <section className="settings-card settings-notifications-card settings-notifications-types-card">
                    <div className="settings-card-header settings-card-header-with-icon settings-notifications-card-header">
                        <span className="settings-card-header-icon">
                                <Layers size={19} />
                        </span>
                        <div>
                            <h3>Tipos de notificação</h3>
                            <p>Defina quais eventos do EVE devem gerar notificações.</p>
                        </div>
                    </div>

                    <div className="settings-notifications-list settings-notifications-types-list">
                        {notificationTypes.map(({ key, title, description, icon: Icon }) => (
                            <div className="settings-notifications-row" key={key}>
                                <span className="settings-notifications-row-icon">
                                    <Icon size={19} />
                                </span>
                                <div className="settings-notifications-row-copy">
                                    <strong>{title}</strong>
                                    <small>{description}</small>
                                </div>
                                <input
                                    className="settings-notifications-switch"
                                    type="checkbox"
                                    role="switch"
                                    aria-label={title}
                                    checked={preferences.types[key]}
                                    onChange={() => toggleType(key)}
                                />
                            </div>
                        ))}
                    </div>
                </section>

                <footer className="settings-notifications-footer">
                    <p className={`settings-notifications-feedback${feedbackIsError ? " is-error" : ""}`} role="status" aria-live="polite">
                        {feedback || (hasUnsavedChanges ? "Você tem alterações que ainda não foram salvas." : "")}
                    </p>
                    <div className="settings-notifications-actions">
                        <EveButton
                            type="button"
                            variant="secondary"
                            size="sm"
                            icon={<RotateCcw size={16} />}
                            onClick={handleRestoreDefaults}
                            className="settings-notifications-restore"
                        >
                            Restaurar padrão
                        </EveButton>
                        <EveButton
                            type="submit"
                            size="sm"
                            icon={<Save size={16} />}
                            className="settings-notifications-save"
                        >
                            Salvar alterações
                        </EveButton>
                    </div>
                </footer>
            </form>
        </section>
    );
};

export default SettingsNotifications;

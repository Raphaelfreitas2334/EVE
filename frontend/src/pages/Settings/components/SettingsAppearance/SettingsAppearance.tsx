import {
    Check,
    Monitor,
    Moon,
    Palette,
    RotateCcw,
    Sun,
} from "lucide-react";

import type {
    CSSProperties,
} from "react";

import {
    useEffect,
    useState,
} from "react";

import EveButton from "../../../../components/UI/Button";
import EveSelect from "../../../../components/UI/Select";

import "./SettingsAppearance.css";

type ThemeMode =
    | "light"
    | "dark"
    | "system";

type AccentColor =
    | "purple"
    | "blue"
    | "green"
    | "red";

type Density =
    | "compact"
    | "normal"
    | "comfortable";

interface AppearanceSettings {
    theme: ThemeMode;
    accent: AccentColor;
    density: Density;
}

const DEFAULT_SETTINGS: AppearanceSettings = {
    theme: "light",
    accent: "purple",
    density: "normal",
};

const STORAGE_KEY =
    "eve-appearance-settings";

const SettingsAppearance = () => {
    const [
        theme,
        setTheme,
    ] = useState<ThemeMode>(
        DEFAULT_SETTINGS.theme,
    );

    const [
        accent,
        setAccent,
    ] = useState<AccentColor>(
        DEFAULT_SETTINGS.accent,
    );

    const [
        density,
        setDensity,
    ] = useState<Density>(
        DEFAULT_SETTINGS.density,
    );

    /*
     * Carrega as configurações salvas
     * quando a tela é aberta.
     */
    useEffect(() => {
        const saved =
            localStorage.getItem(
                STORAGE_KEY,
            );

        if (!saved) {
            return;
        }

        try {
            const parsed =
                JSON.parse(
                    saved,
                ) as Partial<AppearanceSettings>;

            if (
                parsed.theme
            ) {
                setTheme(
                    parsed.theme,
                );
            }

            if (
                parsed.accent
            ) {
                setAccent(
                    parsed.accent,
                );
            }

            if (
                parsed.density
            ) {
                setDensity(
                    parsed.density,
                );
            }
        } catch {
            localStorage.removeItem(
                STORAGE_KEY,
            );
        }
    }, []);

    /*
     * Aplica as variáveis visuais
     * no elemento raiz do EVE.
     */
    const applySettings = (
        settings: AppearanceSettings,
    ) => {
        const root =
            document.documentElement;

        /*
         * Tema
         */
        let isDark = false;

        if (
            settings.theme ===
            "dark"
        ) {
            isDark = true;
        }

        if (
            settings.theme ===
            "system"
        ) {
            isDark =
                window.matchMedia(
                    "(prefers-color-scheme: dark)",
                ).matches;
        }

        document.documentElement.setAttribute(
            "data-eve-theme",
            isDark ? "dark" : "light",
        );

        if (isDark) {
            root.style.setProperty(
                "--background",
                "#0F0D17",
            );

            root.style.setProperty(
                "--foreground",
                "#F8FAFC",
            );

            root.style.setProperty(
                "--muted-foreground",
                "#94A3B8",
            );

            root.style.setProperty(
                "--border",
                "rgba(255,255,255,0.10)",
            );
        } else {
            root.style.setProperty(
                "--background",
                "#F4F6FA",
            );

            root.style.setProperty(
                "--foreground",
                "#111827",
            );

            root.style.setProperty(
                "--muted-foreground",
                "#64748B",
            );

            root.style.setProperty(
                "--border",
                "#E2E8F0",
            );
        }

        /*
         * Cor principal
         */
        const colors: Record<
            AccentColor,
            string
        > = {
            purple: "#7C3AED",
            blue: "#2563EB",
            green: "#16A34A",
            red: "#DC2626",
        };

        root.style.setProperty(
            "--primary",
            colors[
                settings.accent
            ],
        );

        /*
         * Versão suave da cor principal.
         */
        const primarySoft: Record<
            AccentColor,
            string
        > = {
            purple:
                "rgba(124,58,237,0.12)",

            blue:
                "rgba(37,99,235,0.12)",

            green:
                "rgba(22,163,74,0.12)",

            red:
                "rgba(220,38,38,0.12)",
        };

        root.style.setProperty(
            "--primary-soft",
            primarySoft[
                settings.accent
            ],
        );

        /*
         * Densidade
         */
        const densityValues: Record<
            Density,
            string
        > = {
            compact: "0.85",
            normal: "1",
            comfortable: "1.15",
        };

        root.style.setProperty(
            "--eve-density",
            densityValues[
                settings.density
            ],
        );
    };

    /*
     * Aplica as configurações
     * e salva no navegador.
     */
    const handleApply = () => {
        const settings: AppearanceSettings = {
            theme,
            accent,
            density,
        };

        applySettings(
            settings,
        );

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(
                settings,
            ),
        );
    };

    /*
     * Restaura o padrão do EVE.
     */
    const handleReset = () => {
        setTheme(
            DEFAULT_SETTINGS.theme,
        );

        setAccent(
            DEFAULT_SETTINGS.accent,
        );

        setDensity(
            DEFAULT_SETTINGS.density,
        );

        applySettings(
            DEFAULT_SETTINGS,
        );

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(
                DEFAULT_SETTINGS,
            ),
        );
    };

    return (
        <section className="settings-section">

            <div className="settings-section-header">
                <h2>
                    Aparência
                </h2>

                <p>
                    Personalize a aparência
                    do EVE de acordo com
                    suas preferências.
                </p>
            </div>

            {/* ==================================================
                TEMA
            ================================================== */}

            <div className="settings-card">

                <div className="settings-card-header">
                    <h3>
                        Tema
                    </h3>

                    <p>
                        Escolha como o EVE
                        deve ser exibido.
                    </p>
                </div>

                <div className="appearance-theme-grid">

                    {/* CLARO */}

                    <button
                        type="button"
                        className={
                            theme === "light"
                                ? "appearance-theme-card active"
                                : "appearance-theme-card"
                        }
                        onClick={() =>
                            setTheme(
                                "light",
                            )
                        }
                    >
                        <div className="appearance-theme-preview light">

                            <div className="theme-preview-sidebar" />

                            <div className="theme-preview-content">
                                <div />
                                <div />
                                <div />
                            </div>

                        </div>

                        <div className="appearance-theme-label">

                            <Sun size={17} />

                            <span>
                                Claro
                            </span>

                            {theme ===
                                "light" && (
                                <Check
                                    size={17}
                                />
                            )}

                        </div>
                    </button>

                    {/* ESCURO */}

                    <button
                        type="button"
                        className={
                            theme === "dark"
                                ? "appearance-theme-card active"
                                : "appearance-theme-card"
                        }
                        onClick={() =>
                            setTheme(
                                "dark",
                            )
                        }
                    >
                        <div className="appearance-theme-preview dark">

                            <div className="theme-preview-sidebar" />

                            <div className="theme-preview-content">
                                <div />
                                <div />
                                <div />
                            </div>

                        </div>

                        <div className="appearance-theme-label">

                            <Moon size={17} />

                            <span>
                                Escuro
                            </span>

                            {theme ===
                                "dark" && (
                                <Check
                                    size={17}
                                />
                            )}

                        </div>
                    </button>

                    {/* AUTOMÁTICO */}

                    <button
                        type="button"
                        className={
                            theme === "system"
                                ? "appearance-theme-card active"
                                : "appearance-theme-card"
                        }
                        onClick={() =>
                            setTheme(
                                "system",
                            )
                        }
                    >
                        <div className="appearance-theme-preview system">

                            <div className="theme-preview-sidebar" />

                            <div className="theme-preview-content">
                                <div />
                                <div />
                                <div />
                            </div>

                        </div>

                        <div className="appearance-theme-label">

                            <Monitor
                                size={17}
                            />

                            <span>
                                Automático
                            </span>

                            {theme ===
                                "system" && (
                                <Check
                                    size={17}
                                />
                            )}

                        </div>
                    </button>

                </div>

            </div>

            {/* ==================================================
                COR PRINCIPAL
            ================================================== */}

            <div className="settings-card">

                <div className="settings-card-header">
                    <h3>
                        Cor principal
                    </h3>

                    <p>
                        Escolha a cor utilizada
                        nos principais elementos
                        do EVE.
                    </p>
                </div>

                <div className="appearance-color-grid">

                    <button
                        type="button"
                        className={
                            accent === "purple"
                                ? "appearance-color-option active"
                                : "appearance-color-option"
                        }
                        onClick={() =>
                            setAccent(
                                "purple",
                            )
                        }
                    >
                        <span className="appearance-color purple">
                            {accent ===
                                "purple" && (
                                <Check
                                    size={17}
                                />
                            )}
                        </span>

                        <span>
                            Roxo
                        </span>
                    </button>

                    <button
                        type="button"
                        className={
                            accent === "blue"
                                ? "appearance-color-option active"
                                : "appearance-color-option"
                        }
                        onClick={() =>
                            setAccent(
                                "blue",
                            )
                        }
                    >
                        <span className="appearance-color blue">
                            {accent ===
                                "blue" && (
                                <Check
                                    size={17}
                                />
                            )}
                        </span>

                        <span>
                            Azul
                        </span>
                    </button>

                    <button
                        type="button"
                        className={
                            accent === "green"
                                ? "appearance-color-option active"
                                : "appearance-color-option"
                        }
                        onClick={() =>
                            setAccent(
                                "green",
                            )
                        }
                    >
                        <span className="appearance-color green">
                            {accent ===
                                "green" && (
                                <Check
                                    size={17}
                                />
                            )}
                        </span>

                        <span>
                            Verde
                        </span>
                    </button>

                    <button
                        type="button"
                        className={
                            accent === "red"
                                ? "appearance-color-option active"
                                : "appearance-color-option"
                        }
                        onClick={() =>
                            setAccent(
                                "red",
                            )
                        }
                    >
                        <span className="appearance-color red">
                            {accent ===
                                "red" && (
                                <Check
                                    size={17}
                                />
                            )}
                        </span>

                        <span>
                            Vermelho
                        </span>
                    </button>

                </div>

            </div>

            {/* ==================================================
                DENSIDADE
            ================================================== */}

            <div className="settings-card">

                <div className="settings-card-header">
                    <h3>
                        Densidade da interface
                    </h3>

                    <p>
                        Controle o espaço entre
                        os elementos da interface.
                    </p>
                </div>

                <EveSelect
                    label="Densidade"
                    value={density}
                    options={[
                        {
                            value: "compact",
                            label: "Compacta",
                        },
                        {
                            value: "normal",
                            label: "Normal",
                        },
                        {
                            value: "comfortable",
                            label: "Confortável",
                        },
                    ]}
                    onChange={(value) =>
                        setDensity(
                            value as Density,
                        )
                    }
                />

            </div>

            {/* ==================================================
                PRÉ-VISUALIZAÇÃO
            ================================================== */}

            <div className="settings-card">

                <div className="settings-card-header">
                    <h3>
                        Pré-visualização
                    </h3>

                    <p>
                        Veja como as alterações
                        ficarão no sistema.
                    </p>
                </div>

                <div
                    className={`appearance-preview preview-${theme}`}
                    style={{
                        "--preview-primary":
                            accent === "purple"
                                ? "#7C3AED"
                                : accent === "blue"
                                    ? "#2563EB"
                                    : accent === "green"
                                        ? "#16A34A"
                                        : "#DC2626",
                    } as CSSProperties}
                >

                    <div className="appearance-preview-sidebar">

                        <strong>
                            EVE
                        </strong>

                        <span>
                            Dashboard
                        </span>

                        <span>
                            Alunos
                        </span>

                        <span>
                            Professores
                        </span>

                        <span className="selected">
                            Configurações
                        </span>

                    </div>

                    <div className="appearance-preview-content">

                        <div className="appearance-preview-header">
                            Dashboard
                        </div>

                        <div className="appearance-preview-cards">

                            <div>
                                <small>
                                    Professores
                                </small>

                                <strong>
                                    154
                                </strong>
                            </div>

                            <div>
                                <small>
                                    Ativos
                                </small>

                                <strong>
                                    147
                                </strong>
                            </div>

                            <div>
                                <small>
                                    Em licença
                                </small>

                                <strong>
                                    5
                                </strong>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

            {/* ==================================================
                AÇÕES
            ================================================== */}

            <div className="appearance-actions">

                <EveButton
                    variant="secondary"
                    icon={
                        <RotateCcw
                            size={17}
                        />
                    }
                    onClick={
                        handleReset
                    }
                >
                    Restaurar padrão
                </EveButton>

                <EveButton
                    variant="primary"
                    icon={
                        <Palette
                            size={17}
                        />
                    }
                    onClick={
                        handleApply
                    }
                >
                    Aplicar alterações
                </EveButton>

            </div>

        </section>
    );
};

export default SettingsAppearance;
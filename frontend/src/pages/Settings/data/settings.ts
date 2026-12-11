export type SettingsSection =
    | "general"
    | "institution"
    | "account"
    | "security"
    | "notifications"
    | "appearance"
    | "system";

export interface SettingsMenuItem {
    id: SettingsSection;
    label: string;
    description: string;
}

export const settingsMenu: SettingsMenuItem[] = [
    {
        id: "general",
        label: "Geral",
        description:
            "Preferências gerais do sistema.",
    },
    {
        id: "institution",
        label: "Instituição",
        description:
            "Informações da instituição.",
    },
    {
        id: "account",
        label: "Minha conta",
        description:
            "Dados e preferências da sua conta.",
    },
    {
        id: "security",
        label: "Segurança",
        description:
            "Senha, sessões e segurança.",
    },
    {
        id: "notifications",
        label: "Notificações",
        description:
            "Configure suas notificações.",
    },
    {
        id: "appearance",
        label: "Aparência",
        description:
            "Personalize a aparência do EVE.",
    },
    {
        id: "system",
        label: "Sistema",
        description:
            "Informações e configurações do sistema.",
    },
];
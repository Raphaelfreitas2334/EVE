import {
    Eye,
    Pencil,
    LockKeyhole,
    Trash2,
} from "lucide-react";



import type {
    User,
} from "../data/mockUsers";
import type { ContextMenuItem } from "../../../components/Navigation/ContextMenu";

export const createUsersMenu = (
    user: User,
): ContextMenuItem[] => [
    {
        label: "Visualizar",
        icon: <Eye size={16} />,

        onClick: () => {
            console.log(
                "Visualizar usuário:",
                user.name,
            );
        },
    },

    {
        label: "Editar",
        icon: <Pencil size={16} />,

        onClick: () => {
            console.log(
                "Editar usuário:",
                user.name,
            );
        },
    },

    {
        label:
            user.status === "Bloqueado"
                ? "Desbloquear"
                : "Bloquear",

        icon: (
            <LockKeyhole size={16} />
        ),

        onClick: () => {
            console.log(
                "Alterar acesso:",
                user.name,
            );
        },
    },

    {
        divider: true,
    },

    {
        label: "Excluir",
        icon: <Trash2 size={16} />,
        danger: true,

        onClick: () => {
            console.log(
                "Excluir usuário:",
                user.name,
            );
        },
    },
];
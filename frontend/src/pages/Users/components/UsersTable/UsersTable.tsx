import "./UsersTable.css";

import {
    UserRound,
} from "lucide-react";

import EveBadge from "../../../../components/UI/Badge";
import EveContextMenu from "../../../../components/Navigation/ContextMenu";

import EveDataTable, {
    type EveDataTableColumn,
} from "../../../../components/UI/DataTable";

import type {
    User,
} from "../../data/mockUsers";

import type useUsers from "../../hooks/useUsers";

import {
    createUsersMenu,
} from "../../config/UsersMenu";

interface UsersTableProps {
    rows: User[];
    allRows: User[];
    table: ReturnType<typeof useUsers>["table"];
}

const UsersTable = ({
    rows,
    allRows,
    table,
}: UsersTableProps) => {

    const columns: EveDataTableColumn<User>[] = [
        {
            key: "name",
            title: "Usuário",
            width: "350px",
            render: (user) => (
                <div className="users-table-user">
                    <div className="users-table-avatar">
                        <UserRound size={18} />
                    </div>

                    <div className="users-table-user-info">
                        <strong>
                            {user.name}
                        </strong>

                        <span>
                            {user.email}
                        </span>
                    </div>
                </div>
            ),
        },

        {
            key: "profile",
            title: "Perfil",
            width: "190px",
            render: (user) => (
                <span className="users-table-profile">
                    {user.profile}
                </span>
            ),
        },

        {
            key: "course",
            title: "Curso",
            width: "280px",
            render: (user) => (
                <span>
                    {user.course}
                </span>
            ),
        },

        {
            key: "status",
            title: "Status",
            width: "145px",
            align: "center",
            render: (user) => {

                const variant =
                    user.status === "Ativo"
                        ? "success"
                        : user.status === "Bloqueado"
                            ? "danger"
                            : "gray";

                return (
                    <EveBadge variant={variant}>
                        {user.status}
                    </EveBadge>
                );
            },
        },

        {
            key: "lastAccess",
            title: "Último acesso",
            width: "195px",
        },
    ];

    return (
        <div className="users-table">
            <EveDataTable<User>
                rowKey="id"
                columns={columns}
                rows={rows}
                allRows={allRows}
                table={table}
                hoverRows

                actions={(user) => (
                    <EveContextMenu
                        items={createUsersMenu(
                            user,
                        )}
                    />
                )}

                actionsTitle="AÇÕES"
                actionsWidth="70px"

                emptyTitle="Nenhum usuário encontrado"

                emptyDescription={
                    "Não existem usuários para os filtros selecionados."
                }
            />
        </div>
    );
};

export default UsersTable;

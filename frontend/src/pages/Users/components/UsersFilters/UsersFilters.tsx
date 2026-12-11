import { Filter } from "lucide-react";

import EveSearch from "../../../../components/UI/Search";
import EveSelect from "../../../../components/UI/Select";

interface UsersFiltersProps {
    search: string;
    profile: string;
    status: string;
    course: string;

    profileOptions: string[];
    statusOptions: string[];
    courseOptions: string[];

    onSearchChange: (value: string) => void;
    onProfileChange: (value: string) => void;
    onStatusChange: (value: string) => void;
    onCourseChange: (value: string) => void;
}

const UsersFilters = ({
    search,
    profile,
    status,
    course,

    profileOptions,
    statusOptions,
    courseOptions,

    onSearchChange,
    onProfileChange,
    onStatusChange,
    onCourseChange,
}: UsersFiltersProps) => {
    return (
        <section className="users-filters" aria-label="Contexto e filtros de usuários">
            <div className="users-filters-header">
                <div className="users-filter-icon" aria-hidden="true">
                    <Filter size={20} />
                </div>
                <div>
                    <h2>Contexto e filtros</h2>
                    <p>Refine a busca para localizar usuários rapidamente.</p>
                </div>
            </div>

            <div className="users-filters-fields">
                <div className="users-filters-search">
                    <EveSearch
                        value={search}
                        placeholder="Pesquisar usuário..."
                        aria-label="Pesquisar usuário"
                        onChange={onSearchChange}
                    />
                </div>

                <EveSelect
                    value={profile}
                    placeholder="Todos os perfis"
                    options={profileOptions.map(
                        (option) => ({
                            value: option,
                            label: option,
                        }),
                    )}
                    onChange={onProfileChange}
                />

                <EveSelect
                    value={status}
                    placeholder="Todos os status"
                    options={statusOptions.map(
                        (option) => ({
                            value: option,
                            label: option,
                        }),
                    )}
                    onChange={onStatusChange}
                />

                <EveSelect
                    value={course}
                    placeholder="Todos os cursos"
                    options={courseOptions.map(
                        (option) => ({
                            value: option,
                            label: option,
                        }),
                    )}
                    onChange={onCourseChange}
                />
            </div>
        </section>
    );
};

export default UsersFilters;

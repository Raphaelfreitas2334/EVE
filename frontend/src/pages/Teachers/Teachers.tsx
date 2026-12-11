import "./Teachers.css";

import { useMemo, useState } from "react";

import { teachers } from "./data/Teachers";

import TeachersHeader from "./components/TeacherHeader/TeachersHeader";
import TeachersStats from "./components/TeacherStats";
import TeachersSearch from "./components/TeacherSearch";
import TeachersContext from "./components/TeacherContext";
import TeachersTable from "./components/TeacherTable";
import CreateTeachersDialog from "./dialogs/CreateTeacherDialog";

const Teachers = () => {
    const [isCreateTeachersDialogOpen, setIsCreateTeachersDialogOpen] =
        useState(false);

    const [discipline, setDiscipline] = useState("");
    const [category, setCategory] = useState("");
    const [status, setStatus] = useState("");
    const [searchTerm, setSearchTerm] = useState("");

    const disciplineOptions = useMemo(
        () => [...new Set(teachers.map((teacher) => teacher.discipline))],
        [],
    );

    const categoryOptions = useMemo(
        () => [...new Set(teachers.map((teacher) => teacher.category))],
        [],
    );

    const statusOptions = useMemo(
        () => [...new Set(teachers.map((teacher) => teacher.status))],
        [],
    );

    const filteredTeachers = useMemo(() => {
        const normalizedSearch = searchTerm.trim().toLocaleLowerCase("pt-BR");

        return teachers.filter((teacher) => {
            return (
                (!discipline || teacher.discipline === discipline) &&
                (!category || teacher.category === category) &&
                (!status || teacher.status === status) &&
                (!normalizedSearch ||
                    [
                        teacher.fullName,
                        teacher.email,
                        teacher.discipline,
                        teacher.category,
                        teacher.status,
                    ].some((value) =>
                        value.toLocaleLowerCase("pt-BR").includes(normalizedSearch),
                    ))
            );
        });
    }, [discipline, category, searchTerm, status]);

    const clearFilters = () => {
        setDiscipline("");
        setCategory("");
        setStatus("");
        setSearchTerm("");
    };

    return (
        <main className="teachers-page">
            <TeachersHeader
                onCreate={() => setIsCreateTeachersDialogOpen(true)}
            />

            <TeachersStats teachers={filteredTeachers} />

            <TeachersSearch
                value={searchTerm}
                onSearchChange={setSearchTerm}
            />

            <TeachersContext
                discipline={discipline}
                category={category}
                status={status}
                disciplineOptions={disciplineOptions}
                categoryOptions={categoryOptions}
                statusOptions={statusOptions}
                onDisciplineChange={setDiscipline}
                onCategoryChange={setCategory}
                onStatusChange={setStatus}
                onClearFilters={clearFilters}
            />

            <section className="teachers-table-panel" aria-label="Lista de professores">
                <TeachersTable teachers={filteredTeachers} />
            </section>

            <CreateTeachersDialog
                open={isCreateTeachersDialogOpen}
                onClose={() => setIsCreateTeachersDialogOpen(false)}
            />
        </main>
    );
};

export default Teachers;

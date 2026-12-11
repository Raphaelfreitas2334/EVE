import "./Grades.css";

import {
    BarChart3,
    List,
    PieChart,
    TrendingUp,
} from "lucide-react";
import type { ReactNode } from "react";
import Panel from "../../components/UI/Panel/Panel";

import GradesHeader from "./components/GradesHeader";
import GradesFilters from "./components/GradesFilters";
import GradesStats from "./components/GradesStats";
import GradesDistribution from "./components/GradesDistribution";
import GradesTrendChart from "./components/GradesTrendChart";
import GradesTable from "./components/GradesTable";

import EveLineChart from "../../components/UI/Chart/LineChart";
import useGrades from "./hooks/useGrades";

interface GradesPanelTitleProps {
    icon: ReactNode;
    children: string;
}

const GradesPanelTitle = ({ icon, children }: GradesPanelTitleProps) => (
    <span className="grades-panel-title">
        <span className="grades-panel-title-icon" aria-hidden="true">
            {icon}
        </span>
        <span>{children}</span>
    </span>
);

const Grades = () => {
    const primaryColor =
        getComputedStyle(document.documentElement).getPropertyValue("--primary").trim() || "#8B2CF5";

    const {
        filters,
        stats,
        trend,
        gradeEvolution,
        distribution,
        filteredGrades,
        table,
        setPeriod,
        setSearch,
        setCourse,
        setClassroom,
        setStatus,
        clearFilters,
    } = useGrades();

    return (
        <main className="grades">
            <GradesHeader />

            <GradesFilters
                filters={filters}
                onSearchChange={setSearch}
                onCourseChange={setCourse}
                onPeriodChange={setPeriod}
                onClassroomChange={setClassroom}
                onStatusChange={setStatus}
                onClearFilters={clearFilters}
            />

            <GradesStats
                stats={stats}
            />

            <section className="grades-grid">
                <Panel title={<GradesPanelTitle icon={<BarChart3 size={16} />}>Frequência por Turma</GradesPanelTitle>}>

                    <GradesTrendChart
                        data={trend}
                    />

                </Panel>

                <Panel title={<GradesPanelTitle icon={<PieChart size={16} />}>Distribuição das Notas</GradesPanelTitle>}>

                    <GradesDistribution
                        labels={distribution.labels}
                        data={distribution.data}
                    />

                </Panel>

                <Panel title={<GradesPanelTitle icon={<TrendingUp size={16} />}>Evolução da Média Geral</GradesPanelTitle>}>

                    <EveLineChart
                        title="Evolução da Média Geral"
                        labels={gradeEvolution.labels}
                        data={gradeEvolution.data}
                        color={primaryColor}
                    />

                </Panel>

            </section>
            

            <section className="grades-grid-2">
                <Panel title={<GradesPanelTitle icon={<List size={16} />}>Lista de Notas</GradesPanelTitle>}>
                    <div className="grades-table">
                        <GradesTable
                            rows={table.rows}
                            allRows={filteredGrades}
                            table={table}
                        />
                    </div>

                </Panel>

            </section>

        </main>
    );
};

export default Grades;



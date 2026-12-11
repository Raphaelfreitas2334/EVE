import "./SubjectsOverview.css";

import EveDoughnutChart from "../../../../components/UI/Chart/DoughnutChart";
import Panel from "../../../../components/UI/Panel/Panel";
import type { SubjectsModel } from "../../data/mockSubjects";

interface SubjectsOverviewProps {
  subjects: SubjectsModel[];
}

const SubjectsOverview = ({ subjects }: SubjectsOverviewProps) => {
  const activeSubjects = subjects.filter((item) => item.status === "Ativa").length;
  const plannedSubjects = subjects.filter((item) => item.status === "Planejada").length;
  const closedSubjects = subjects.filter((item) => item.status === "Encerrada").length;
  const total = subjects.length;
  const primaryColor =
    getComputedStyle(document.documentElement).getPropertyValue("--primary").trim() || "#6D28D9";

  const percentage = (value: number) => (total === 0 ? 0 : Math.round((value / total) * 100));
  const legendItems = [
    { label: "Ativas", count: activeSubjects, color: primaryColor },
    { label: "Planejadas", count: plannedSubjects, color: "#38BDF8" },
    { label: "Encerradas", count: closedSubjects, color: "#EF4444" },
  ];

  return (
    <Panel title="Visão Geral">
      <div className="subjects-overview">
        <div className="subjects-overview-chart">
          <EveDoughnutChart
            labels={legendItems.map((item) => item.label)}
            data={legendItems.map((item) => item.count)}
            colors={legendItems.map((item) => item.color)}
            height={160}
            cutout="62%"
            showLegend={false}
          />
        </div>

        <div className="subjects-overview-legend" aria-label="Distribuição por status">
          {legendItems.map((item) => (
            <div className="legend-item" key={item.label}>
              <span className="legend-color" style={{ background: item.color }} />
              <span>{item.label}</span>
              <strong>{percentage(item.count)}%</strong>
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );
};

export default SubjectsOverview;

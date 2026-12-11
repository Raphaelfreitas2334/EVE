import "./ClassesOverview.css";
import Panel from "../../../../components/UI/Panel/Panel";
import EveDoughnutChart from "../../../../components/UI/Chart/DoughnutChart";
import type { ClassModel } from "../../data/mockClasses";

interface ClassesOverviewProps {
  classes: ClassModel[];
}

const ClassesOverview = ({ classes }: ClassesOverviewProps) => {
  const activeClasses = classes.filter((item) => item.status === "Ativa").length;
  const plannedClasses = classes.filter((item) => item.status === "Planejada").length;
  const closedClasses = classes.filter((item) => item.status === "Encerrada").length;
  const primaryColor =
    getComputedStyle(document.documentElement).getPropertyValue("--primary").trim() || "#6D28D9";

  return (
    <Panel title="Visão Geral">
      <EveDoughnutChart
        labels={["Ativas", "Planejadas", "Encerradas"]}
        data={[activeClasses, plannedClasses, closedClasses]}
        colors={[primaryColor, "#B86CFF", "#EF4444"]}
        height={115}
        cutout="64%"
        legendPosition="right"
        legendFontSize={9}
        showDataLabels
      />
    </Panel>
  );
};

export default ClassesOverview;

import "./SubjectsWorkloadChart.css";

import type { SubjectsModel } from "../../data/mockSubjects";
import Panel from "../../../../components/UI/Panel/Panel";
import EveHorizontalBarChart from "../../../../components/UI/Chart/HorizontalBarChart";

interface SubjectsWorkloadChartProps {
  subjects: SubjectsModel[];
}

const SubjectsWorkloadChart = ({ subjects }: SubjectsWorkloadChartProps) => {
  const courses = [...new Set(subjects.map((subject) => subject.course))];
  const workloadByCourse = courses.map((course) =>
    subjects
      .filter((subject) => subject.course === course)
      .reduce((total, subject) => total + subject.workload, 0),
  );
  const primaryColor =
    getComputedStyle(document.documentElement).getPropertyValue("--primary").trim() || "#6D28D9";

  return (
    <Panel title="Carga Horária por Curso">
      <div className="subjects-workload-chart">
        <EveHorizontalBarChart
          labels={courses}
          data={workloadByCourse}
          unit="h"
          height={205}
          colors={[primaryColor]}
        />
      </div>
    </Panel>
  );
};

export default SubjectsWorkloadChart;

import "./EveDoughnutChart.css";

import {
  ArcElement,
  Chart as ChartJS,
  Legend,
  Tooltip,
} from "chart.js";
import ChartDataLabels from "chartjs-plugin-datalabels";
import { Doughnut } from "react-chartjs-2";
import { getChartTextColors } from "../../../../config/chart";

ChartJS.register(ArcElement, Tooltip, Legend);

interface EveDoughnutChartProps {
  labels: string[];
  data: number[];
  colors?: string[];
  height?: number;
  cutout?: string | number;
  legendPosition?: "top" | "left" | "bottom" | "right";
  showLegend?: boolean;
  showDataLabels?: boolean;
  legendFontSize?: number;
}

const EveDoughnutChart = ({
  labels,
  data,
  colors = ["#6D28D9", "#22C55E", "#F59E0B", "#EF4444", "#3B82F6"],
  height = 350,
  cutout = "50%",
  legendPosition = "bottom",
  showLegend = true,
  showDataLabels = false,
  legendFontSize = 7,
}: EveDoughnutChartProps) => {
  const textColors = getChartTextColors();

  return (
    <div className="eve-doughnut-chart" style={{ height }}>
      <Doughnut
        data={{
          labels,
          datasets: [
            {
              data,
              backgroundColor: colors,
              borderWidth: 0,
            },
          ],
        }}
        plugins={[ChartDataLabels]}
        options={{
          responsive: true,
          maintainAspectRatio: false,
          cutout,
          plugins: {
            legend: {
              display: showLegend,
              position: legendPosition,
              labels: {
                color: textColors.secondary,
                boxWidth: 9,
                boxHeight: 9,
                padding: 9,
                font: { size: legendFontSize },
              },
            },
            datalabels: {
              display: showDataLabels,
              color: "#FFFFFF",
              font: { size: 11, weight: "bold" },
              formatter: (value: number) => (value === 0 ? "" : value),
            },
          },
        }}
      />
    </div>
  );
};

export default EveDoughnutChart;

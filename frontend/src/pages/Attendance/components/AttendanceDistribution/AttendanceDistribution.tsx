import EveDoughnutChart from "../../../../components/UI/Chart/DoughnutChart";

interface AttendanceDistributionProps {
  data: number[];
  averageFrequency: number;
}

const AttendanceDistribution = ({
  data,
  averageFrequency,
}: AttendanceDistributionProps) => {
  const items = [
    { label: "Acima de 90%", value: data[0] ?? 0, color: "#14D9A0" },
    { label: "Entre 75% e 90%", value: data[1] ?? 0, color: "#258BFF" },
    { label: "Abaixo de 75%", value: (data[2] ?? 0) + (data[3] ?? 0), color: "#FFB800" },
  ];
  const total = items.reduce((sum, item) => sum + item.value, 0);
  const getPercentage = (value: number) => (total > 0 ? Math.round((value / total) * 100) : 0);

  return (
    <div className="attendance-distribution">
      <div className="attendance-distribution-chart" aria-label={`Frequência média de ${averageFrequency.toFixed(1)}%`}>
        <EveDoughnutChart
          labels={items.map((item) => item.label)}
          data={items.map((item) => item.value)}
          colors={items.map((item) => item.color)}
          height={146}
          cutout="72%"
          showLegend={false}
        />
        <div className="attendance-distribution-center" aria-hidden="true">
          <strong>{averageFrequency.toFixed(1)}%</strong>
          <span>Frequência média</span>
        </div>
      </div>

      <div className="attendance-distribution-legend">
        {items.map((item) => (
          <div className="attendance-distribution-item" key={item.label}>
            <span className="attendance-distribution-swatch" style={{ background: item.color }} />
            <span className="attendance-distribution-label">{item.label}</span>
            <strong>{getPercentage(item.value)}%</strong>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AttendanceDistribution;

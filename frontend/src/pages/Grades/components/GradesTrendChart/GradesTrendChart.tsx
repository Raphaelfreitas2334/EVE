import EveHorizontalBarChart from "../../../../components/UI/Chart/HorizontalBarChart";

interface GradesTrendChartProps {

    data: {

        label: string;

        value: number;

    }[];

}

const GradesTrendChart = ({

    data,

}: GradesTrendChartProps) => {
    const primaryColor =
        getComputedStyle(document.documentElement).getPropertyValue("--primary").trim() || "#8B2CF5";

    return (

        <EveHorizontalBarChart

            labels={data.map(item => item.label)}

            data={data.map(item => item.value)}

            colors={[primaryColor]}

            gridColor="rgba(216, 197, 255, .14)"

            height={220}

            unit="%"

        />

    );

};

export default GradesTrendChart;

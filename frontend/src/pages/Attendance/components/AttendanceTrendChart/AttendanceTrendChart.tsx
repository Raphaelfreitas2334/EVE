import EveHorizontalBarChart from "../../../../components/UI/Chart/HorizontalBarChart";

interface AttendanceTrendChartProps {

    data: {

        label: string;

        value: number;

    }[];

}

const AttendanceTrendChart = ({

    data,

}: AttendanceTrendChartProps) => {
    const primaryColor =
        getComputedStyle(document.documentElement).getPropertyValue("--primary").trim() || "#6D28D9";

    return (

        <EveHorizontalBarChart

            labels={data.map(item => item.label)}

            data={data.map(item => item.value)}

            colors={[primaryColor]}

            gridColor="rgba(216, 197, 255, .14)"

            height={205}

            unit="%"

        />

    );

};

export default AttendanceTrendChart;

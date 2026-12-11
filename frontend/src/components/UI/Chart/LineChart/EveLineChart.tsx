import "./EveLineChart.css";

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip,
    Filler,
} from "chart.js";

import { Line } from "react-chartjs-2";
import { getChartTextColors } from "../../../../config/chart";

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip,
    Filler,
);

interface EveLineChartProps {

    title?: string;

    labels: string[];

    data: number[];

    color?: string;

    min?: number;

    max?: number;

    stepSize?: number;

    valueLabel?: string;

    decimalPlaces?: number;

}

const EveLineChart = ({

    title,

    labels,

    data,

    color = "#6D28D9",

    min = 0,

    max = 10,

    stepSize = 2,

    valueLabel = "Média",

    decimalPlaces = 2,

}: EveLineChartProps) => {

    const textColors = getChartTextColors();

    return (

        <div className="eve-line-chart">

            {title && (
                <h3>
                    {title}
                </h3>
            )}

            <div className="eve-line-chart-wrapper">

                <Line

                    data={{

                        labels,

                        datasets: [
                            {
                                data,

                                borderColor: color,

                                backgroundColor: `${color}20`,

                                borderWidth: 3,

                                fill: true,

                                tension: 0.35,

                                pointRadius: 5,

                                pointHoverRadius: 7,

                                pointBackgroundColor: color,

                                pointBorderColor: "#FFFFFF",

                                pointBorderWidth: 2,
                            },
                        ],

                    }}

                    options={{

                        responsive: true,

                        maintainAspectRatio: false,

                        plugins: {

                            legend: {
                                display: false,
                            },

                            tooltip: {

                                callbacks: {

                                    label: context => {

                                        const value =
                                            context.parsed.y;

                                        return ` ${valueLabel}: ${Number(value).toFixed(decimalPlaces)}`;

                                    },

                                },

                            },

                        },

                        scales: {

                            x: {

                                ticks: {
                                    color: textColors.secondary,
                                    font: { size: 7 },
                                },

                                grid: {
                                    display: false,
                                },

                                border: {
                                    display: false,
                                },

                            },

                            y: {

                                min,

                                max,

                                ticks: {

                                    stepSize,
                                    color: textColors.secondary,
                                    font: { size: 7 },

                                },

                                grid: {
                                    color: "rgba(148, 163, 184, 0.13)",
                                },

                                border: {
                                    display: false,
                                },

                            },

                        },

                    }}

                />

            </div>

        </div>

    );
};

export default EveLineChart;

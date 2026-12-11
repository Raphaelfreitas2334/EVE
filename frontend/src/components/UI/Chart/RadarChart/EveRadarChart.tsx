import "./EveRadarChart.css";

import {
    Chart as ChartJS,
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend,
} from "chart.js";

import { Radar } from "react-chartjs-2";
import { getChartTextColors } from "../../../../config/chart";

ChartJS.register(
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend
);

interface EveRadarChartProps{

    labels:string[];

    data:number[];

    color?:string;

}

const EveRadarChart = ({
    labels,
    data,
    color="#6D28D9",
}: EveRadarChartProps) => {

    const textColors = getChartTextColors();

    return(

        <div className="eve-radar-chart">

            <Radar

                data={{

                    labels,

                    datasets:[{

                        data,

                        borderColor:color,

                        backgroundColor:`${color}25`,

                        pointBackgroundColor:color,

                        pointBorderColor:"#fff",

                        pointRadius:4,

                    }],

                }}

                options={{

                    responsive:true,

                    maintainAspectRatio:false,

                    plugins:{

                        legend:{
                            display:false,
                        },

                    },

                    scales:{

                        r:{

                            beginAtZero:true,

                            suggestedMax:100,

                            pointLabels: {
                                color: textColors.secondary,
                                font: { size: 7 },
                            },

                            ticks: {
                                color: textColors.secondary,
                                backdropColor: "transparent",
                                font: { size: 6 },
                            },

                            grid: {
                                color: "rgba(148, 163, 184, 0.2)",
                            },

                            angleLines: {
                                color: "rgba(148, 163, 184, 0.2)",
                            },

                        },

                    },

                }}

            />

        </div>

    );

};

export default EveRadarChart;

import "./EveChartCard.css";

import EveCard from "../Card";

import { MoreVertical } from "lucide-react";

interface EveChartCardProps {

    title: string;

    subtitle?: string;

    children: React.ReactNode;

    icon?: React.ReactNode;

}

const EveChartCard = ({
    title,
    subtitle,
    children,
    icon,
}: EveChartCardProps) => {

    return (

        <EveCard className={icon ? "dashboard-chart-card" : ""}>

            <div className="chart-card-header">

                <div>

                    <h3>
                        {icon && <span className="chart-card-icon">{icon}</span>}
                        {title}
                    </h3>

                    {subtitle && (

                        <p>{subtitle}</p>

                    )}

                </div>

                <button>

                    <MoreVertical size={20}/>

                </button>

            </div>

            <div className="chart-card-body">

                {children}

            </div>

        </EveCard>

    );

};

export default EveChartCard;

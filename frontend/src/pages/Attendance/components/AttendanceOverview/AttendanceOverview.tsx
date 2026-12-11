

import EveProgressList from "../../../../components/UI/ProgressList/ndex";
import type {
    EveProgressListItem,
} from "../../../../components/UI/ProgressList/types";

interface AttendanceOverviewProps {

    items: EveProgressListItem[];

}

const AttendanceOverview = ({

    items,

}: AttendanceOverviewProps) => {
    const primaryColor =
        getComputedStyle(document.documentElement).getPropertyValue("--primary").trim() || "#6D28D9";
    const colors = [primaryColor, "#258BFF", "#19D99A", "#FFB800"];
    const coloredItems = items.map((item, index) => ({
        ...item,
        color: colors[index % colors.length],
    }));

    return (

        <EveProgressList

            items={coloredItems}

            showValue={false}

            showPercentage

            showProgress

        />

    );

};

export default AttendanceOverview;

export const getChartTextColors = () => {
    const styles = getComputedStyle(document.documentElement);

    return {
        primary: styles.getPropertyValue("--text-primary").trim() || "#374151",
        secondary: styles.getPropertyValue("--text-secondary").trim() || "#6B7280",
    };
};


import "./Dashboard.css";

import DashboardStats from "./components/DashboardStats/DashboardStats";
import DashboardHeader from "./components/DashboardHeader/DashboardHeader";
import DashboardActivities from "./components/DashboardActivities/DashboardActivities";
import DashboardPulse from "./components/DashboardPulse/DashboardPulse";
import IntelligenceCenter from "./components/IntelligenceCenter";
import DashboardInsights from "./components/DashboardInsights/DashboardInsights";
import DashboardCharts from "./components/DashboardCharts/DashboardCharts";

// Ajustes visuais centralizados do Dashboard
import "./DashboardLayoutTune.css";

const Dashboard = () => {
  return (
    <main className="dashboard-page">
      <DashboardHeader />

      <DashboardStats />

      <div className="dashboard-middle-grid">
        <DashboardActivities />
        <DashboardPulse />
      </div>

      <IntelligenceCenter />

      <DashboardInsights />

      <DashboardCharts />
    </main>
  );
};

export default Dashboard;

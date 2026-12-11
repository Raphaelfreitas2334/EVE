import "./DashboardHeader.css";
import { useState } from "react";
import { CalendarDays, ChevronDown, Download, LayoutDashboard } from "lucide-react";

const reportMetrics = [
  ["Alunos", "1.245", "+12 este mês"],
  ["Professores", "82", "+2 este mês"],
  ["Turmas", "36", "Todas ativas"],
  ["Frequência", "94%", "Excelente"],
];

const DashboardHeader = () => {
  const [period, setPeriod] = useState("30");

  const handleExport = () => {
    const periodLabel = period === "7"
      ? "Últimos 7 dias"
      : period === "90"
        ? "Últimos 90 dias"
        : "Últimos 30 dias";
    const rows = [
      ["Relatório do dashboard", periodLabel],
      ["Indicador", "Valor", "Variação"],
      ...reportMetrics,
    ];
    const csv = rows
      .map((row) => row.map((value) => '"' + value.replace(/"/g, '""') + '"').join(";"))
      .join("\r\n");
    const url = URL.createObjectURL(new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "eve-dashboard.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <header className="dashboard-overview-header">
      <div className="dashboard-overview-title">
        <div className="dashboard-overview-icon"><LayoutDashboard size={19} /></div>
        <div>
          <h1>Visão geral</h1>
          <p>Acompanhe os indicadores e a saúde da sua instituição em tempo real.</p>
        </div>
      </div>

      <div className="dashboard-header-actions">
        <label className="dashboard-period-select">
          <CalendarDays size={14} />
          <select value={period} onChange={(event) => setPeriod(event.target.value)} aria-label="Período do dashboard">
            <option value="7">Últimos 7 dias</option>
            <option value="30">Últimos 30 dias</option>
            <option value="90">Últimos 90 dias</option>
          </select>
          <ChevronDown size={13} />
        </label>
        <button type="button" className="dashboard-export-button" onClick={handleExport}>
          <Download size={14} />
          Exportar relatório
        </button>
      </div>
    </header>
  );
};

export default DashboardHeader;

import {
    AlertTriangle,
    CalendarDays,
    Code2,
    Database,
    Download,
    ExternalLink,
    Eye,
    FileText,
    HardDrive,
    Info,
    Layers,
    RefreshCw,
    Server,
    Shield,
    Wrench,
} from "lucide-react";

import EveButton from "../../../../components/UI/Button";
import api from "../../../../services/api";

import "./SettingsSystem.css";

const frontendVersion = "0.0.0";
const currentBuildMode = import.meta.env.MODE || "Não informado";
const apiBaseUrl = api.defaults.baseURL ?? "Não configurado";

const installationDetails = [
    { label: "Versão do frontend", value: frontendVersion, icon: Code2 },
    { label: "Modo do build", value: currentBuildMode, icon: Server },
    { label: "Endpoint configurado", value: apiBaseUrl, icon: Database, isLong: true },
    { label: "Última atualização", value: "Não informada", icon: CalendarDays },
];

const serviceRows = [
    {
        label: "API EVE",
        detail: "O projeto não disponibiliza endpoint de health check.",
        status: "Não verificado",
        icon: Server,
    },
    {
        label: "Banco de dados",
        detail: "Backend e configuração de persistência não encontrados.",
        status: "Não configurado",
        icon: Database,
    },
    {
        label: "Autenticação",
        detail: "Não há serviço de autenticação conectado neste checkout.",
        status: "Pendente",
        icon: Shield,
    },
    {
        label: "Armazenamento",
        detail: "Nenhum serviço de arquivos foi identificado.",
        status: "Não configurado",
        icon: HardDrive,
    },
];

const SettingsSystem = () => (
    <section className="settings-section settings-system">
        <header className="settings-section-header">
            <h2>Sistema</h2>
            <p>Monitore os serviços e gerencie as configurações técnicas do EVE.</p>
        </header>

        <div className="settings-system-status settings-card">
            <span className="settings-system-status-icon">
                <AlertTriangle size={23} />
            </span>
            <span className="settings-system-status-divider" aria-hidden="true" />
            <div className="settings-system-status-copy">
                <h3>Estado dos serviços não verificado</h3>
                <p>Este checkout não contém endpoint de monitoramento do backend.</p>
            </div>
            <span className="settings-system-badge">
                <span aria-hidden="true" />
                Sem verificação
            </span>
        </div>

        <div className="settings-system-grid settings-system-installation-grid">
            <section className="settings-card settings-system-card">
                <div className="settings-card-header settings-card-header-with-icon settings-system-card-header">
                    <span className="settings-card-header-icon">
                        <Info size={19} />
                    </span>
                    <div>
                        <h3>Informações da instalação</h3>
                    </div>
                </div>

                <div className="settings-system-details-list">
                    {installationDetails.map(({ label, value, icon: Icon, isLong }) => (
                        <div className="settings-system-detail-row" key={label}>
                            <Icon size={18} aria-hidden="true" />
                            <strong>{label}</strong>
                            <span className={isLong ? "is-long-value" : ""} title={isLong ? value : undefined}>
                                {value}
                            </span>
                        </div>
                    ))}
                </div>
            </section>

            <section className="settings-card settings-system-card">
                <div className="settings-card-header settings-card-header-with-icon settings-system-card-header">
                    <span className="settings-card-header-icon">
                        <Layers size={19} />
                    </span>
                    <div>
                        <h3>Serviços do sistema</h3>
                    </div>
                </div>

                <div className="settings-system-services-list">
                    {serviceRows.map(({ label, detail, status, icon: Icon }) => (
                        <div className="settings-system-service-row" key={label}>
                            <Icon size={18} aria-hidden="true" />
                            <div>
                                <strong>{label}</strong>
                                <small>{detail}</small>
                            </div>
                            <span className="settings-system-service-status" title={detail}>
                                {status}
                            </span>
                        </div>
                    ))}
                </div>
            </section>
        </div>

        <div className="settings-system-grid settings-system-maintenance-grid">
            <section className="settings-card settings-system-card settings-system-database-card">
                <div className="settings-card-header settings-card-header-with-icon settings-system-card-header">
                    <span className="settings-card-header-icon">
                        <Database size={19} />
                    </span>
                    <div>
                        <h3>Banco de dados</h3>
                    </div>
                </div>

                <div className="settings-system-database-status">
                    <span className="settings-system-database-icon">
                        <Database size={25} />
                    </span>
                    <div>
                        <strong>Persistência não configurada</strong>
                        <p>Esta cópia não inclui backend, migrations ou conexão de banco.</p>
                    </div>
                    <span className="settings-system-service-status">Indisponível</span>
                </div>

                <EveButton
                    type="button"
                    variant="outline"
                    size="sm"
                    icon={<Eye size={16} />}
                    className="settings-system-secondary-action"
                    disabled
                    title="A consulta depende do serviço de persistência."
                >
                    Ver detalhes
                </EveButton>
            </section>

            <section className="settings-card settings-system-card settings-system-backup-card">
                <div className="settings-card-header settings-card-header-with-icon settings-system-card-header">
                    <span className="settings-card-header-icon">
                        <RefreshCw size={19} />
                    </span>
                    <div>
                        <h3>Backup e manutenção</h3>
                    </div>
                </div>

                <div className="settings-system-backup-settings">
                    <div className="settings-system-backup-row">
                        <div>
                            <strong>Backup automático</strong>
                            <small>Rotina de cópias de segurança</small>
                        </div>
                        <input
                            className="settings-system-disabled-switch"
                            type="checkbox"
                            role="switch"
                            aria-label="Backup automático indisponível"
                            disabled
                        />
                    </div>
                    <div className="settings-system-backup-row">
                        <CalendarDays size={17} aria-hidden="true" />
                        <strong>Último backup</strong>
                        <span>Não disponível</span>
                    </div>
                </div>

                <p className="settings-system-action-note">
                    Backup e manutenção só poderão ser executados após a integração do backend.
                </p>
                <div className="settings-system-actions">
                    <EveButton
                        type="button"
                        size="sm"
                        icon={<Download size={16} />}
                        disabled
                        title="A ação depende de um serviço de backup."
                    >
                        Executar backup
                    </EveButton>
                    <EveButton
                        type="button"
                        variant="outline"
                        size="sm"
                        icon={<Wrench size={16} />}
                        className="settings-system-secondary-action"
                        disabled
                        title="A ação depende de um serviço de manutenção."
                    >
                        Modo de manutenção
                    </EveButton>
                </div>
            </section>
        </div>

        <section className="settings-card settings-system-card settings-system-log-card">
            <div className="settings-card-header settings-card-header-with-icon settings-system-card-header">
                <span className="settings-card-header-icon">
                    <FileText size={19} />
                </span>
                <div>
                    <h3>Registro do sistema</h3>
                </div>
            </div>

            <div className="settings-system-empty-state">
                <span><AlertTriangle size={18} aria-hidden="true" /></span>
                <div>
                    <strong>Nenhum registro disponível</strong>
                    <p>Os registros reais dependem da API de logs do backend, ainda não presente neste checkout.</p>
                </div>
            </div>

            <button
                className="settings-system-log-link"
                type="button"
                disabled
                title="A consulta depende da API de logs."
            >
                <ExternalLink size={16} />
                Ver todos os registros
            </button>
        </section>
    </section>
);

export default SettingsSystem;

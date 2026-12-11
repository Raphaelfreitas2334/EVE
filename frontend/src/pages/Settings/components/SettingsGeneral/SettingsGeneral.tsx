import { Building2, Settings2 } from "lucide-react";

import EveInput from "../../../../components/UI/Input";
import EveSelect from "../../../../components/UI/Select";

const SettingsGeneral = () => {
    return (
        <section className="settings-section">

            <div className="settings-section-header">
                <h2>
                    Configurações gerais
                </h2>

                <p>
                    Defina as preferências básicas
                    de funcionamento do EVE.
                </p>
            </div>

            <div className="settings-card">

                <div className="settings-card-header settings-card-header-with-icon">
                    <span className="settings-card-header-icon">
                        <Building2 size={23} />
                    </span>

                    <div>
                        <h3>Informações do sistema</h3>
                        <p>Configure como o sistema será apresentado.</p>
                    </div>
                </div>

                <div className="settings-form-grid">

                    <EveInput
                        label="Nome da instituição"
                        placeholder="Digite o nome da instituição"
                        defaultValue="EVE Educational Vision Ecosystem"
                    />

                    <EveInput
                        label="Nome do sistema"
                        placeholder="Digite o nome do sistema"
                        defaultValue="EVE"
                    />

                    <EveSelect
                        label="Idioma"
                        value="pt-BR"
                        options={[
                            {
                                value: "pt-BR",
                                label: "Português (Brasil)",
                            },
                            {
                                value: "en-US",
                                label: "English (United States)",
                            },
                        ]}
                        onChange={() => {}}
                    />

                    <EveSelect
                        label="Fuso horário"
                        value="America/Sao_Paulo"
                        options={[
                            {
                                value: "America/Sao_Paulo",
                                label:
                                    "(UTC-03:00) São Paulo",
                            },
                        ]}
                        onChange={() => {}}
                    />

                    <EveSelect
                        label="Formato de data"
                        value="DD/MM/YYYY"
                        options={[
                            {
                                value: "DD/MM/YYYY",
                                label: "DD/MM/AAAA",
                            },
                            {
                                value: "MM/DD/YYYY",
                                label: "MM/DD/AAAA",
                            },
                        ]}
                        onChange={() => {}}
                    />

                </div>
            </div>

            <div className="settings-card">

                <div className="settings-card-header settings-card-header-with-icon">
                    <span className="settings-card-header-icon">
                        <Settings2 size={23} />
                    </span>

                    <div>
                        <h3>Preferências</h3>
                        <p>Escolha como o EVE deve se comportar.</p>
                    </div>
                </div>

                <div className="settings-preferences">

                    <label className="settings-switch-row">
                        <span>
                            <strong>
                                Mensagens de confirmação
                            </strong>

                            <small>
                                Exibir confirmação antes
                                de ações importantes.
                            </small>
                        </span>

                        <input
                            type="checkbox"
                            defaultChecked
                        />
                    </label>

                    <label className="settings-switch-row">
                        <span>
                            <strong>
                                Notificações do sistema
                            </strong>

                            <small>
                                Receber notificações
                                importantes do EVE.
                            </small>
                        </span>

                        <input
                            type="checkbox"
                            defaultChecked
                        />
                    </label>

                    <label className="settings-switch-row">
                        <span>
                            <strong>
                                Abrir dashboard
                                automaticamente
                            </strong>

                            <small>
                                Abrir o dashboard ao
                                entrar no sistema.
                            </small>
                        </span>

                        <input
                            type="checkbox"
                        />
                    </label>

                </div>
            </div>

        </section>
    );
};

export default SettingsGeneral;

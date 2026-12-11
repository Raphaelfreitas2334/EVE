import EveInput from "../../../../components/UI/Input";

const SettingsAccount = () => {
    return (
        <section className="settings-section">

            <div className="settings-section-header">
                <h2>Minha conta</h2>

                <p>
                    Gerencie suas informações pessoais
                    e preferências da conta.
                </p>
            </div>

            <div className="settings-card">

                <div className="settings-card-header">
                    <h3>
                        Informações pessoais
                    </h3>

                    <p>
                        Essas informações identificam
                        você dentro do EVE.
                    </p>
                </div>

                <div className="settings-account-profile">

                    <div className="settings-account-avatar">
                        RS
                    </div>

                    <div className="settings-account-info">
                        <strong>
                            Raphael Santos
                        </strong>

                        <span>
                            Administrador
                        </span>

                        <button
                            type="button"
                            className="settings-secondary-button"
                        >
                            Alterar foto
                        </button>
                    </div>

                </div>

                <div className="settings-form-grid">

                    <EveInput
                        label="Nome completo"
                        value="Raphael Santos"
                        onChange={() => {}}
                    />

                    <EveInput
                        label="E-mail"
                        type="email"
                        value="raphael@eve.edu.br"
                        onChange={() => {}}
                    />

                    <EveInput
                        label="Perfil"
                        value="Administrador"
                        disabled
                        onChange={() => {}}
                    />

                    <EveInput
                        label="Status"
                        value="Ativo"
                        disabled
                        onChange={() => {}}
                    />

                </div>

            </div>

            <div className="settings-card">

                <div className="settings-card-header">
                    <h3>
                        Preferências da conta
                    </h3>

                    <p>
                        Escolha quais informações deseja
                        receber.
                    </p>
                </div>

                <div className="settings-preferences">

                    <label className="settings-switch-row">
                        <span>
                            <strong>
                                Novidades do EVE
                            </strong>

                            <small>
                                Receber informações sobre
                                novidades e atualizações.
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
                                Resumo semanal
                            </strong>

                            <small>
                                Receber um resumo semanal
                                das principais atividades.
                            </small>
                        </span>

                        <input
                            type="checkbox"
                            defaultChecked
                        />
                    </label>

                </div>

            </div>

            <div className="settings-card">

                <div className="settings-card-header">
                    <h3>Segurança</h3>

                    <p>
                        Gerencie a segurança da sua conta.
                    </p>
                </div>

                <div className="settings-security-row">

                    <div>
                        <strong>Senha</strong>

                        <small>
                            Última alteração: Não informado
                        </small>
                    </div>

                    <button
                        type="button"
                        className="settings-secondary-button"
                    >
                        Alterar senha
                    </button>

                </div>

            </div>

        </section>
    );
};

export default SettingsAccount;
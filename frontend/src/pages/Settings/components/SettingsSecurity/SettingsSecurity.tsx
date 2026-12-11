import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import {
    Activity,
    Check,
    KeyRound,
    LockKeyhole,
    Monitor,
    Power,
    ShieldAlert,
    Smartphone,
} from "lucide-react";

import EveButton from "../../../../components/UI/Button";
import EveInput from "../../../../components/UI/Input";

import "./SettingsSecurity.css";

interface PasswordFormValues {
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
}

const EMPTY_PASSWORD_FORM: PasswordFormValues = {
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
};

const SettingsSecurity = () => {
    const [passwords, setPasswords] = useState(EMPTY_PASSWORD_FORM);
    const [message, setMessage] = useState("");
    const [hasError, setHasError] = useState(false);

    const updatePassword = (event: ChangeEvent<HTMLInputElement>) => {
        const field = event.currentTarget.name as keyof PasswordFormValues;
        const value = event.currentTarget.value;
        setPasswords((current) => ({ ...current, [field]: value }));
        setMessage("");
        setHasError(false);
    };

    const handlePasswordSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!passwords.currentPassword || !passwords.newPassword || !passwords.confirmPassword) {
            setMessage("Preencha os três campos de senha.");
            setHasError(true);
            return;
        }

        if (passwords.newPassword !== passwords.confirmPassword) {
            setMessage("A nova senha e a confirmação estão diferentes.");
            setHasError(true);
            return;
        }

        setPasswords({ ...EMPTY_PASSWORD_FORM });
        setMessage("A troca de senha ainda não está conectada ao serviço de autenticação.");
        setHasError(false);
    };

    return (
        <section className="settings-section settings-security">
            <header className="settings-section-header">
                <h2>Segurança</h2>
                <p>Gerencie sua senha, sessões e proteção da conta.</p>
            </header>

            <div className="settings-card settings-security-status">
                <span className="settings-security-icon">
                    <ShieldAlert size={25} />
                </span>
                <span className="settings-security-divider" aria-hidden="true" />
                <div className="settings-security-status-copy">
                    <h3>Proteção da conta</h3>
                    <p>Os controles de segurança aguardam integração com o serviço de autenticação.</p>
                </div>
                <span className="settings-security-status-badge">
                    <span aria-hidden="true" />
                    Integração pendente
                </span>
            </div>

            <form className="settings-card settings-security-password-card" onSubmit={handlePasswordSubmit}>
                <div className="settings-card-header settings-card-header-with-icon settings-security-card-header">
                    <span className="settings-card-header-icon">
                        <LockKeyhole size={19} />
                    </span>
                    <div>
                        <h3>Senha e autenticação</h3>
                    </div>
                </div>

                <div className="settings-form-grid settings-security-password-grid">
                    <EveInput
                        label="Senha atual"
                        name="currentPassword"
                        type="password"
                        placeholder="Digite sua senha atual"
                        value={passwords.currentPassword}
                        onChange={updatePassword}
                        autoComplete="current-password"
                    />
                    <EveInput
                        label="Nova senha"
                        name="newPassword"
                        type="password"
                        placeholder="Digite a nova senha"
                        value={passwords.newPassword}
                        onChange={updatePassword}
                        autoComplete="new-password"
                    />
                    <EveInput
                        label="Confirmar nova senha"
                        name="confirmPassword"
                        type="password"
                        placeholder="Confirme a nova senha"
                        value={passwords.confirmPassword}
                        onChange={updatePassword}
                        autoComplete="new-password"
                    />
                </div>

                <div className="settings-security-password-footer">
                    <div className="settings-security-policy">
                        <span>Política de senha</span>
                        <span className="settings-security-policy-track" aria-hidden="true">
                            <span />
                        </span>
                        <small>Verificação no servidor</small>
                    </div>

                    <EveButton
                        type="submit"
                        size="sm"
                        icon={<KeyRound size={16} />}
                        className="settings-security-submit"
                    >
                        Alterar senha
                    </EveButton>
                </div>

                {message && (
                    <p
                        className={`settings-security-message${hasError ? " is-error" : ""}`}
                        role="status"
                        aria-live="polite"
                    >
                        {message}
                    </p>
                )}
            </form>

            <div className="settings-card settings-security-two-factor">
                <span className="settings-card-header-icon">
                    <Smartphone size={19} />
                </span>
                <div className="settings-security-two-factor-copy">
                    <h3>Autenticação em duas etapas</h3>
                    <p>Adicione uma camada extra de proteção à sua conta.</p>
                </div>
                <span className="settings-security-unavailable">Indisponível</span>
                <input
                    className="settings-security-toggle"
                    type="checkbox"
                    checked={false}
                    disabled
                    aria-label="Autenticação em duas etapas indisponível"
                    readOnly
                />
            </div>

            <div className="settings-card settings-security-section-card">
                <div className="settings-card-header settings-card-header-with-icon settings-security-card-header">
                    <span className="settings-card-header-icon">
                        <Monitor size={19} />
                    </span>
                    <div>
                        <h3>Sessões ativas</h3>
                        <p>Dispositivos conectados à sua conta.</p>
                    </div>
                </div>

                <div className="settings-security-empty">
                    <p>A consulta e o encerramento de sessões dependem do serviço de autenticação.</p>
                </div>

                <EveButton
                    type="button"
                    variant="outline"
                    size="sm"
                    icon={<Power size={15} />}
                    className="settings-security-end-sessions"
                    disabled
                >
                    Encerrar outras sessões
                </EveButton>
            </div>

            <div className="settings-card settings-security-section-card">
                <div className="settings-card-header settings-card-header-with-icon settings-security-card-header">
                    <span className="settings-card-header-icon">
                        <Activity size={19} />
                    </span>
                    <div>
                        <h3>Atividade de segurança</h3>
                    </div>
                </div>

                <div className="settings-security-empty settings-security-activity-empty">
                    <span className="settings-security-empty-icon">
                        <Check size={16} />
                    </span>
                    <p>O histórico de segurança será exibido quando essa integração estiver disponível.</p>
                </div>
            </div>
        </section>
    );
};

export default SettingsSecurity;

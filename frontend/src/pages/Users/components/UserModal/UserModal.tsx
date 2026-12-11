import { X } from "lucide-react";
import { useEffect, useState } from "react";

import EveButton from "../../../../components/UI/Button";
import EveInput from "../../../../components/UI/Input";
import EveSelect from "../../../../components/UI/Select";

import "./UserModal.css";

interface UserModalProps {
    open: boolean;
    onClose: () => void;
}

interface FormErrors {
    name?: string;
    email?: string;
    profile?: string;
    course?: string;
    password?: string;
    confirmPassword?: string;
}

const UserModal = ({
    open,
    onClose,
}: UserModalProps) => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [profile, setProfile] = useState("");
    const [status, setStatus] = useState("Ativo");
    const [course, setCourse] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] =
        useState("");

    const [errors, setErrors] =
        useState<FormErrors>({});

    /*
     * Sempre que o modal abrir, começamos
     * com o formulário limpo.
     */
    useEffect(() => {
        if (!open) {
            return;
        }

        setName("");
        setEmail("");
        setProfile("");
        setStatus("Ativo");
        setCourse("");
        setPassword("");
        setConfirmPassword("");
        setErrors({});
    }, [open]);

    /*
     * Administrador e Secretaria não precisam
     * estar vinculados a um curso específico.
     */
    const isAdministrativeProfile =
        profile === "Administrador" ||
        profile === "Secretaria";

    /*
     * Quando o perfil não exige curso,
     * limpamos o curso selecionado.
     */
    useEffect(() => {
        if (isAdministrativeProfile) {
            setCourse("");

            setErrors((current) => ({
                ...current,
                course: undefined,
            }));
        }
    }, [isAdministrativeProfile]);

    if (!open) {
        return null;
    }

    const validate = (): boolean => {
        const newErrors: FormErrors = {};

        if (!name.trim()) {
            newErrors.name =
                "Informe o nome completo.";
        }

        if (!email.trim()) {
            newErrors.email =
                "Informe o e-mail.";
        } else {
            const emailRegex =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailRegex.test(email)) {
                newErrors.email =
                    "Informe um e-mail válido.";
            }
        }

        if (!profile) {
            newErrors.profile =
                "Selecione o perfil.";
        }

        if (!isAdministrativeProfile && !course) {
            newErrors.course =
                "Selecione o curso.";
        }

        if (!password) {
            newErrors.password =
                "Informe uma senha.";
        } else if (password.length < 6) {
            newErrors.password =
                "A senha deve possuir pelo menos 6 caracteres.";
        }

        if (!confirmPassword) {
            newErrors.confirmPassword =
                "Confirme a senha.";
        } else if (
            password !== confirmPassword
        ) {
            newErrors.confirmPassword =
                "As senhas não coincidem.";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = () => {
        if (!validate()) {
            return;
        }

        console.log({
            name: name.trim(),
            email: email.trim(),
            profile,
            status,
            course: isAdministrativeProfile
                ? "Todos"
                : course,
            password,
        });

        onClose();
    };

    return (
        <div
            className="user-modal-overlay"
            onMouseDown={(event) => {
                if (
                    event.target === event.currentTarget
                ) {
                    onClose();
                }
            }}
        >
            <section
                className="user-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="user-modal-title"
            >
                <header className="user-modal-header">
                    <div>
                        <h2 id="user-modal-title">
                            Novo usuário
                        </h2>

                        <p>
                            Cadastre um novo usuário
                            no sistema.
                        </p>
                    </div>

                    <button
                        type="button"
                        className="user-modal-close"
                        onClick={onClose}
                        aria-label="Fechar"
                    >
                        <X size={20} />
                    </button>
                </header>

                <div className="user-modal-body">

                    <div className="user-modal-field-full">
                        <EveInput
                            label="Nome completo"
                            placeholder="Digite o nome completo"
                            value={name}
                            onChange={(event) =>
                                setName(
                                    event.target.value,
                                )
                            }
                            error={errors.name}
                            required
                        />
                    </div>

                    <div className="user-modal-field-full">
                        <EveInput
                            label="E-mail"
                            type="email"
                            placeholder="usuario@eve.edu.br"
                            value={email}
                            onChange={(event) =>
                                setEmail(
                                    event.target.value,
                                )
                            }
                            error={errors.email}
                            required
                        />
                    </div>

                    <div className="user-modal-grid">

                        <EveSelect
                            label="Perfil"
                            placeholder="Selecione o perfil"
                            value={profile}
                            options={[
                                {
                                    value: "Administrador",
                                    label: "Administrador",
                                },
                                {
                                    value: "Professor",
                                    label: "Professor",
                                },
                                {
                                    value: "Secretaria",
                                    label: "Secretaria",
                                },
                                {
                                    value: "Coordenador",
                                    label: "Coordenador",
                                },
                            ]}
                            onChange={setProfile}
                            error={errors.profile}
                            required
                        />

                        <EveSelect
                            label="Status"
                            value={status}
                            options={[
                                {
                                    value: "Ativo",
                                    label: "Ativo",
                                },
                                {
                                    value: "Inativo",
                                    label: "Inativo",
                                },
                                {
                                    value: "Bloqueado",
                                    label: "Bloqueado",
                                },
                            ]}
                            onChange={setStatus}
                            required
                        />

                    </div>

                    <div className="user-modal-field-full">
                        <EveSelect
                            label="Curso"
                            placeholder={
                                isAdministrativeProfile
                                    ? "Não se aplica"
                                    : "Selecione o curso"
                            }
                            value={course}
                            disabled={
                                isAdministrativeProfile
                            }
                            options={[
                                {
                                    value:
                                        "Desenvolvimento de Sistemas",
                                    label:
                                        "Desenvolvimento de Sistemas",
                                },
                                {
                                    value:
                                        "Ciência de Dados",
                                    label:
                                        "Ciência de Dados",
                                },
                                {
                                    value:
                                        "Programação Front-End",
                                    label:
                                        "Programação Front-End",
                                },
                                {
                                    value:
                                        "Banco de Dados",
                                    label:
                                        "Banco de Dados",
                                },
                                {
                                    value:
                                        "Análise de Sistemas",
                                    label:
                                        "Análise de Sistemas",
                                },
                            ]}
                            onChange={setCourse}
                            error={errors.course}
                        />
                    </div>

                    <div className="user-modal-grid">

                        <EveInput
                            label="Senha"
                            type="password"
                            placeholder="Digite a senha"
                            value={password}
                            onChange={(event) =>
                                setPassword(
                                    event.target.value,
                                )
                            }
                            error={errors.password}
                            required
                        />

                        <EveInput
                            label="Confirmar senha"
                            type="password"
                            placeholder="Confirme a senha"
                            value={confirmPassword}
                            onChange={(event) =>
                                setConfirmPassword(
                                    event.target.value,
                                )
                            }
                            error={
                                errors.confirmPassword
                            }
                            required
                        />

                    </div>

                </div>

                <footer className="user-modal-footer">
                    <EveButton
                        variant="secondary"
                        onClick={onClose}
                    >
                        Cancelar
                    </EveButton>

                    <EveButton
                        variant="primary"
                        onClick={handleSubmit}
                    >
                        Salvar usuário
                    </EveButton>
                </footer>
            </section>
        </div>
    );
};

export default UserModal;
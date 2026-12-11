import { useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import {
    Info,
    Landmark,
    Mail,
    MapPin,
    RotateCcw,
    Save,
    Upload,
} from "lucide-react";

import EveButton from "../../../../components/UI/Button";
import EveInput from "../../../../components/UI/Input";
import EveSelect from "../../../../components/UI/Select";

import "./SettingsInstitution.css";

interface InstitutionFormValues {
    institutionName: string;
    tradeName: string;
    cnpj: string;
    inepCode: string;
    institutionType: string;
    administrativeNature: string;
    email: string;
    phone: string;
    website: string;
    cep: string;
    street: string;
    number: string;
    complement: string;
    city: string;
    state: string;
}

const EMPTY_FORM: InstitutionFormValues = {
    institutionName: "",
    tradeName: "",
    cnpj: "",
    inepCode: "",
    institutionType: "",
    administrativeNature: "",
    email: "",
    phone: "",
    website: "",
    cep: "",
    street: "",
    number: "",
    complement: "",
    city: "",
    state: "",
};

const stateOptions = [
    ["AC", "Acre"], ["AL", "Alagoas"], ["AP", "Amapá"],
    ["AM", "Amazonas"], ["BA", "Bahia"], ["CE", "Ceará"],
    ["DF", "Distrito Federal"], ["ES", "Espírito Santo"],
    ["GO", "Goiás"], ["MA", "Maranhão"], ["MT", "Mato Grosso"],
    ["MS", "Mato Grosso do Sul"], ["MG", "Minas Gerais"],
    ["PA", "Pará"], ["PB", "Paraíba"], ["PR", "Paraná"],
    ["PE", "Pernambuco"], ["PI", "Piauí"], ["RJ", "Rio de Janeiro"],
    ["RN", "Rio Grande do Norte"], ["RS", "Rio Grande do Sul"],
    ["RO", "Rondônia"], ["RR", "Roraima"], ["SC", "Santa Catarina"],
    ["SP", "São Paulo"], ["SE", "Sergipe"], ["TO", "Tocantins"],
].map(([value, label]) => ({ value, label }));

const SettingsInstitution = () => {
    const [formData, setFormData] = useState(EMPTY_FORM);
    const [logoFileName, setLogoFileName] = useState("");
    const [feedback, setFeedback] = useState("");
    const logoInputRef = useRef<HTMLInputElement>(null);

    const updateField = (field: keyof InstitutionFormValues, value: string) => {
        setFormData((current) => ({ ...current, [field]: value }));
        setFeedback("");
    };

    const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
        updateField(event.currentTarget.name as keyof InstitutionFormValues, event.currentTarget.value);
    };

    const handleDiscard = () => {
        setFormData({ ...EMPTY_FORM });
        setLogoFileName("");
        setFeedback("Alterações descartadas.");

        if (logoInputRef.current) {
            logoInputRef.current.value = "";
        }
    };

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setFeedback("O salvamento ainda não está conectado ao servidor.");
    };

    return (
        <section className="settings-section settings-institution">
            <header className="settings-section-header">
                <h2>Dados da instituição</h2>
                <p>Mantenha as informações institucionais atualizadas.</p>
            </header>

            <form className="settings-institution-form" onSubmit={handleSubmit}>
                <div className="settings-card settings-institution-identity">
                    <span className="settings-institution-identity-icon">
                        <Landmark size={30} />
                    </span>

                    <span className="settings-institution-divider" aria-hidden="true" />

                    <div className="settings-institution-identity-copy">
                        <h3>Identidade institucional</h3>
                        <p>Informações oficiais da instituição.</p>
                        {logoFileName && (
                            <small className="settings-institution-logo-name">{logoFileName}</small>
                        )}
                    </div>

                    <input
                        ref={logoInputRef}
                        className="settings-institution-file-input"
                        type="file"
                        accept="image/*"
                        aria-label="Selecionar logotipo da instituição"
                        onChange={(event) => {
                            setLogoFileName(event.currentTarget.files?.[0]?.name ?? "");
                            setFeedback("");
                        }}
                    />

                    <button
                        className="settings-institution-logo-button"
                        type="button"
                        onClick={() => logoInputRef.current?.click()}
                    >
                        <Upload size={16} />
                        Alterar logotipo
                    </button>
                </div>

                <div className="settings-card settings-institution-card">
                    <div className="settings-card-header settings-card-header-with-icon settings-institution-card-header">
                        <span className="settings-card-header-icon">
                            <Info size={19} />
                        </span>
                        <div>
                            <h3>Informações básicas</h3>
                        </div>
                    </div>

                    <div className="settings-form-grid settings-institution-basic-grid">
                        <EveInput
                            label="Nome da instituição"
                            name="institutionName"
                            placeholder="Digite o nome da instituição"
                            value={formData.institutionName}
                            onChange={handleInputChange}
                        />
                        <EveInput
                            label="Nome fantasia"
                            name="tradeName"
                            placeholder="Nome de exibição"
                            value={formData.tradeName}
                            onChange={handleInputChange}
                        />
                        <EveInput
                            label="CNPJ"
                            name="cnpj"
                            placeholder="00.000.000/0000-00"
                            value={formData.cnpj}
                            onChange={handleInputChange}
                        />
                        <EveInput
                            label="Código INEP"
                            name="inepCode"
                            placeholder="Código INEP"
                            value={formData.inepCode}
                            onChange={handleInputChange}
                        />
                        <EveSelect
                            label="Tipo de instituição"
                            value={formData.institutionType}
                            placeholder="Selecione o tipo"
                            options={[
                                { value: "basic-education", label: "Educação básica" },
                                { value: "professional-education", label: "Educação profissional" },
                                { value: "higher-education", label: "Educação superior" },
                                { value: "other", label: "Outro" },
                            ]}
                            onChange={(value) => updateField("institutionType", value)}
                        />
                        <EveSelect
                            label="Natureza administrativa"
                            value={formData.administrativeNature}
                            placeholder="Selecione a natureza"
                            options={[
                                { value: "federal", label: "Pública federal" },
                                { value: "state", label: "Pública estadual" },
                                { value: "municipal", label: "Pública municipal" },
                                { value: "private", label: "Privada" },
                            ]}
                            onChange={(value) => updateField("administrativeNature", value)}
                        />
                    </div>
                </div>

                <div className="settings-institution-details-grid">
                    <div className="settings-card settings-institution-card">
                        <div className="settings-card-header settings-card-header-with-icon settings-institution-card-header">
                            <span className="settings-card-header-icon">
                                <Mail size={18} />
                            </span>
                            <div>
                                <h3>Contato institucional</h3>
                            </div>
                        </div>

                        <div className="settings-form-grid settings-institution-contact-grid">
                            <EveInput
                                label="E-mail institucional"
                                name="email"
                                type="email"
                                placeholder="contato@instituicao.edu.br"
                                value={formData.email}
                                onChange={handleInputChange}
                            />
                            <EveInput
                                label="Telefone"
                                name="phone"
                                type="tel"
                                placeholder="(00) 00000-0000"
                                value={formData.phone}
                                onChange={handleInputChange}
                            />
                            <EveInput
                                label="Site oficial"
                                name="website"
                                type="url"
                                placeholder="www.instituicao.edu.br"
                                value={formData.website}
                                onChange={handleInputChange}
                            />
                        </div>
                    </div>

                    <div className="settings-card settings-institution-card">
                        <div className="settings-card-header settings-card-header-with-icon settings-institution-card-header">
                            <span className="settings-card-header-icon">
                                <MapPin size={18} />
                            </span>
                            <div>
                                <h3>Endereço</h3>
                            </div>
                        </div>

                        <div className="settings-form-grid settings-institution-address-grid">
                            <EveInput
                                label="CEP"
                                name="cep"
                                placeholder="00000-000"
                                value={formData.cep}
                                onChange={handleInputChange}
                            />
                            <EveInput
                                label="Logradouro"
                                name="street"
                                placeholder="Rua / Avenida"
                                value={formData.street}
                                onChange={handleInputChange}
                            />
                            <EveInput
                                label="Número"
                                name="number"
                                placeholder="Nº"
                                value={formData.number}
                                onChange={handleInputChange}
                            />
                            <EveInput
                                label="Complemento"
                                name="complement"
                                placeholder="Opcional"
                                value={formData.complement}
                                onChange={handleInputChange}
                            />
                            <EveInput
                                label="Cidade"
                                name="city"
                                placeholder="Cidade"
                                value={formData.city}
                                onChange={handleInputChange}
                            />
                            <EveSelect
                                label="UF"
                                value={formData.state}
                                placeholder="UF"
                                options={stateOptions}
                                onChange={(value) => updateField("state", value)}
                            />
                        </div>
                    </div>
                </div>

                <div className="settings-institution-footer">
                    <span className="settings-institution-feedback" role="status" aria-live="polite">
                        {feedback}
                    </span>

                    <div className="settings-institution-actions">
                        <EveButton
                            type="button"
                            variant="secondary"
                            size="sm"
                            icon={<RotateCcw size={16} />}
                            onClick={handleDiscard}
                            className="settings-institution-discard"
                        >
                            Descartar alterações
                        </EveButton>
                        <EveButton
                            type="submit"
                            variant="primary"
                            size="sm"
                            icon={<Save size={16} />}
                            className="settings-institution-save"
                        >
                            Salvar alterações
                        </EveButton>
                    </div>
                </div>
            </form>
        </section>
    );
};

export default SettingsInstitution;

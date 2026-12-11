import "./TeachersSearch.css";
import EveSearch from "../../../../components/UI/Search";
import EveButton from "../../../../components/UI/Button";
import { Download, Upload } from "lucide-react";

interface TeachersSearchProps {
  value: string;
  onSearchChange: (value: string) => void;
}

const TeachersSearch = ({ value, onSearchChange }: TeachersSearchProps) => (
  <section className="teachers-search" aria-label="Buscar e gerenciar professores">
    <div className="teachers-search-input">
      <EveSearch
        value={value}
        onChange={onSearchChange}
        placeholder="Pesquisar professor..."
        aria-label="Pesquisar professor"
      />
    </div>

    <div className="teachers-search-actions">
      <EveButton variant="outline" size="sm" className="teachers-utility-button">
        <Download size={16} />
        Exportar
      </EveButton>

      <EveButton variant="outline" size="sm" className="teachers-utility-button">
        <Upload size={16} />
        Importar
      </EveButton>
    </div>
  </section>
);

export default TeachersSearch;

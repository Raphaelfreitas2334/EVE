
import { useEffect, useRef, useState } from "react";
import {
  BrainCircuit,
  Menu,
  X,
  ArrowUpRight,
  ChevronDown,
} from "lucide-react";
import {
  Link,
  NavLink,
  useLocation,
} from "react-router-dom";

import "./Header.css";

const navigation = [
  { label: "Plataforma", to: "/", end: true },
  { label: "Funcionalidades", to: "/funcionalidades", end: false },
  { label: "Como funciona", to: "/como-funciona", end: false },
  { label: "Planos", to: "/precos", end: false },
];

const moreNavigation = [
  { label: "Demonstração", to: "/demo" },
  { label: "Sobre o EVE", to: "/sobre" },
  { label: "Contato", to: "/contato" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  const moreRef = useRef<HTMLDivElement>(null);

  const location = useLocation();

  const erpUrl =
    import.meta.env.VITE_ERP_URL || "http://localhost:5173";

  const closeMenus = () => {
    setMenuOpen(false);
    setMoreOpen(false);
  };

  const isMoreActive = moreNavigation.some(
    (item) => item.to === location.pathname
  );

  // Fecha o dropdown ao clicar fora dele.
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        moreRef.current &&
        !moreRef.current.contains(event.target as Node)
      ) {
        setMoreOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMoreOpen(false);
        setMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <header className="commercial-header">
      <div className="header-container">

        {/* LOGO */}
        <Link to="/" className="brand" onClick={closeMenus}>
          <div className="brand-icon">
            <BrainCircuit size={29} />
          </div>

          <div>
            <strong>EVE</strong>
            <span>Educational Vision Ecosystem</span>
          </div>
        </Link>

        {/* BOTÃO MOBILE */}
        <button
          className="mobile-menu-button"
          type="button"
          onClick={() => {
            setMenuOpen((previous) => !previous);
            setMoreOpen(false);
          }}
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        {/* NAVEGAÇÃO */}
        <nav className={`header-navigation ${menuOpen ? "open" : ""}`}>

          {/* LINKS PRINCIPAIS */}
          {navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={closeMenus}
              className={({ isActive }) =>
                isActive ? "active" : undefined
              }
            >
              {item.label}
            </NavLink>
          ))}

          {/* MENU MAIS */}
          <div
            className="header-more-dropdown"
            ref={moreRef}
          >
            <button
              type="button"
              className={`header-more-button ${
                isMoreActive ? "active" : ""
              } ${moreOpen ? "open" : ""}`}
              onClick={() => setMoreOpen((previous) => !previous)}
              aria-expanded={moreOpen}
              aria-haspopup="true"
            >
              Mais

              <ChevronDown
                size={16}
                className="header-more-chevron"
              />
            </button>

            {/* LISTA SUSPENSA */}
            {moreOpen && (
              <div className="header-more-menu">
                <span className="header-more-label">
                  CONHEÇA O EVE
                </span>

                {moreNavigation.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={closeMenus}
                    className={({ isActive }) =>
                      `header-more-link ${
                        isActive ? "active" : ""
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
            )}
          </div>

          {/* ACESSAR SISTEMA MOBILE */}
          <a
            href={erpUrl}
            className="header-login mobile-login"
          >
            Acessar EVE
            <ArrowUpRight size={17} />
          </a>
        </nav>

        {/* ACESSAR SISTEMA DESKTOP */}
        <a
          href={erpUrl}
          className="header-login desktop-login"
        >
          Acessar sistema
          <ArrowUpRight size={17} />
        </a>

      </div>
    </header>
  );
}

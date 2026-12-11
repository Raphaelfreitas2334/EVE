import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";

import {
  Bell,
  CalendarClock,
  CheckCheck,
  CircleUserRound,
  LogOut,
  Menu,
  NotebookPen,
  Search,
  TriangleAlert,
  X,
} from "lucide-react";
import { MENU } from "../../../constants/menu";

interface NavbarProps {
  showMenuButton: boolean;
  menuExpanded: boolean;
  mobileOpen: boolean;
  onMenuClick: () => void;
  onNavigate: () => void;
}

const notifications = [
  {
    id: "risk-students",
    title: "Alunos precisam de atenção",
    description: "3 alunos estão com risco acadêmico elevado.",
    time: "Há 10 min",
    route: "/reports",
    icon: TriangleAlert,
    tone: "warning",
  },
  {
    id: "attendance",
    title: "Frequência atualizada",
    description: "Os dados de presença da semana estão disponíveis.",
    time: "Há 1 h",
    route: "/attendance",
    icon: CalendarClock,
    tone: "info",
  },
  {
    id: "grades",
    title: "Notas publicadas",
    description: "Há novos resultados para consultar.",
    time: "Ontem",
    route: "/grades",
    icon: NotebookPen,
    tone: "success",
  },
];

const Navbar = ({
  showMenuButton,
  menuExpanded,
  mobileOpen,
  onMenuClick,
  onNavigate,
}: NavbarProps) => {
  const navigate = useNavigate();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [readNotifications, setReadNotifications] = useState<string[]>([]);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const notificationsRef = useRef<HTMLDivElement>(null);

  const searchResults = useMemo(() => {
    const normalize = (value: string) =>
      value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("pt-BR");
    const query = normalize(searchQuery.trim());
    const pages = MENU.filter((item) => normalize(item.title).includes(query));

    return query ? pages : pages.slice(0, 6);
  }, [searchQuery]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLocaleLowerCase() === "k") {
        event.preventDefault();
        setNotificationsOpen(false);
        setSearchOpen(true);
      }

      if (event.key === "Escape") {
        setSearchOpen(false);
        setSearchQuery("");
        setNotificationsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }
  }, [searchOpen]);

  useEffect(() => {
    const handleOutsideClick = (event: PointerEvent) => {
      if (!notificationsRef.current?.contains(event.target as Node)) {
        setNotificationsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);
    return () => document.removeEventListener("pointerdown", handleOutsideClick);
  }, []);

  const goTo = (path: string) => {
    navigate(path);
    onNavigate();
  };

  const openSearch = () => {
    setNotificationsOpen(false);
    setSearchQuery("");
    setSearchOpen(true);
  };

  const closeSearch = () => {
    setSearchOpen(false);
    setSearchQuery("");
  };

  const unreadCount = notifications.length - readNotifications.length;

  return (
    <header className="navbar">
      <div className="navbar-left">
        {showMenuButton && (
          <button
            type="button"
            className="navbar-menu-button"
            onClick={onMenuClick}
            aria-label={mobileOpen ? "Fechar menu" : menuExpanded ? "Recolher menu" : "Abrir menu"}
            aria-expanded={menuExpanded}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        )}

        <button
          type="button"
          className="navbar-dashboard-link"
          onClick={() => goTo("/dashboard")}
        >
          Dashboard
        </button>
      </div>

      <button
        type="button"
        className="navbar-search-trigger"
        onClick={openSearch}
        aria-label="Abrir pesquisa do EVE"
        aria-keyshortcuts="Control+K Meta+K"
      >
        <Search size={18} aria-hidden="true" />
        <span>Buscar no EVE... (alunos, turmas, disciplinas...)</span>
        <kbd>Ctrl + K</kbd>
      </button>

      <div className="navbar-right">
        <button
          type="button"
          className="navbar-icon logout-button"
          aria-label="Sair"
          onClick={() => goTo("/login")}
        >
          <LogOut size={20} />
        </button>

        <div className="navbar-notifications" ref={notificationsRef}>
          <button
            type="button"
            className="navbar-icon navbar-notifications-trigger"
            aria-label={`Notificações${unreadCount ? `, ${unreadCount} não lidas` : ""}`}
            aria-expanded={notificationsOpen}
            aria-controls="navbar-notifications-panel"
            onClick={() => setNotificationsOpen((open) => !open)}
          >
            <Bell size={20} />
            {unreadCount > 0 && <span className="navbar-notification-dot" />}
          </button>

          {notificationsOpen && (
            <section
              className="navbar-notifications-panel"
              id="navbar-notifications-panel"
              aria-label="Notificações recentes"
            >
              <div className="navbar-notifications-heading">
                <div>
                  <h2>Notificações</h2>
                  <span>{unreadCount ? `${unreadCount} não lidas` : "Tudo em dia"}</span>
                </div>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    className="navbar-notifications-read-all"
                    onClick={() => setReadNotifications(notifications.map(({ id }) => id))}
                  >
                    <CheckCheck size={14} />
                    Marcar como lidas
                  </button>
                )}
              </div>

              <div className="navbar-notifications-list">
                {notifications.map((notification) => {
                  const Icon = notification.icon;
                  const isRead = readNotifications.includes(notification.id);

                  return (
                    <button
                      type="button"
                      className={`navbar-notification-item ${isRead ? "read" : "unread"}`}
                      key={notification.id}
                      onClick={() => {
                        setReadNotifications((current) =>
                          current.includes(notification.id)
                            ? current
                            : [...current, notification.id],
                        );
                        setNotificationsOpen(false);
                        goTo(notification.route);
                      }}
                    >
                      <span className={`navbar-notification-icon ${notification.tone}`}>
                        <Icon size={17} />
                      </span>
                      <span className="navbar-notification-copy">
                        <strong>{notification.title}</strong>
                        <span>{notification.description}</span>
                        <small>{notification.time}</small>
                      </span>
                      {!isRead && <span className="navbar-notification-unread-dot" />}
                    </button>
                  );
                })}
              </div>
            </section>
          )}
        </div>

        <button
          type="button"
          className="navbar-icon navbar-profile-button"
          aria-label="Abrir configurações"
          title="Configurações"
          onClick={() => goTo("/settings")}
        >
          <CircleUserRound size={24} />
        </button>
      </div>

      {searchOpen && (
        <div
          className="navbar-search-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeSearch();
            }
          }}
        >
          <section
            className="navbar-search-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="Pesquisar no EVE"
          >
            <div className="navbar-search-field">
              <Search size={20} aria-hidden="true" />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && searchResults[0]) {
                    goTo(searchResults[0].route);
                    closeSearch();
                  }
                }}
                placeholder="Pesquisar telas do EVE..."
                aria-label="Pesquisar telas do EVE"
              />
              <kbd>ESC</kbd>
              <button
                type="button"
                className="navbar-search-close"
                aria-label="Fechar pesquisa"
                onClick={closeSearch}
              >
                <X size={18} />
              </button>
            </div>

            <div className="navbar-search-results">
              <p>{searchQuery ? "Resultados" : "Acesso rápido"}</p>
              {searchResults.length ? searchResults.map((item) => {
                const Icon = item.icon;

                return (
                  <button
                    type="button"
                    className="navbar-search-result"
                    key={item.route}
                    onClick={() => {
                      goTo(item.route);
                      closeSearch();
                    }}
                  >
                    <Icon size={18} />
                    <span>{item.title}</span>
                    <span className="navbar-search-result-route">Abrir</span>
                  </button>
                );
              }) : (
                <div className="navbar-search-empty">Nenhuma tela encontrada para essa busca.</div>
              )}
            </div>
          </section>
        </div>
      )}
    </header>
  );
};

export default Navbar;

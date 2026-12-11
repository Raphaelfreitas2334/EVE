import {
    Bell,
    Building2,
    Monitor,
    Settings as SettingsIcon,
    Shield,
    User,
    UserRoundCog,
} from "lucide-react";

import type {
    SettingsSection,
} from "../../data/settings";

import {
    settingsMenu,
} from "../../data/settings";

interface SettingsSidebarProps {
    activeSection: SettingsSection;

    onSectionChange: (
        section: SettingsSection,
    ) => void;
}

const icons = {
    general: SettingsIcon,
    institution: Building2,
    account: User,
    security: Shield,
    notifications: Bell,
    appearance: Monitor,
    system: UserRoundCog,
};

const SettingsSidebar = ({
    activeSection,
    onSectionChange,
}: SettingsSidebarProps) => {
    return (
        <aside className="settings-sidebar">
            <div className="settings-sidebar-header">
                <h2>Configurações</h2>

                <p>
                    Personalize o EVE de acordo
                    com suas necessidades.
                </p>
            </div>

            <nav className="settings-sidebar-nav">
                {settingsMenu.map((item) => {
                    const Icon =
                        icons[item.id];

                    const isActive =
                        activeSection === item.id;

                    return (
                        <button
                            key={item.id}
                            type="button"
                            className={
                                isActive
                                    ? "settings-nav-item active"
                                    : "settings-nav-item"
                            }
                            onClick={() =>
                                onSectionChange(
                                    item.id,
                                )
                            }
                        >
                            <span className="settings-nav-icon">
                                <Icon size={18} />
                            </span>

                            <span className="settings-nav-content">
                                <strong>
                                    {item.label}
                                </strong>

                                <small>
                                    {item.description}
                                </small>
                            </span>
                        </button>
                    );
                })}
            </nav>
        </aside>
    );
};

export default SettingsSidebar;
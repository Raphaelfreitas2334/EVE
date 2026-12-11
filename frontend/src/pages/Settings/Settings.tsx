import "./Settings.css";

import SettingsSidebar from "./components/SettingsSidebar/SettingsSidebar";
import SettingsGeneral from "./components/SettingsGeneral/SettingsGeneral";
import SettingsAccount from "./components/SettingsAccount/SettingsAccount";
import SettingsInstitution from "./components/SettingsInstitution/SettingsInstitution";
import SettingsSecurity from "./components/SettingsSecurity/SettingsSecurity";
import SettingsNotifications from "./components/SettingsNotifications/SettingsNotifications";
import SettingsSystem from "./components/SettingsSystem/SettingsSystem";

import useSettings from "./hooks/useSettings";
import SettingsAppearance from "./components/SettingsAppearance/SettingsAppearance";
import SettingsWaves from "./components/SettingsWaves";
import { settingsMenu } from "./data/settings";
import { Settings2 } from "lucide-react";


const Settings = () => {
    const {
        activeSection,
        setActiveSection,
    } = useSettings();
    const activeSectionItem = settingsMenu.find(
        (item) => item.id === activeSection,
    );

    return (
        <main className="settings-page">
            <SettingsWaves />

            <div className="settings-page-header">
                <h1>Configurações</h1>

                <p>
                    Gerencie as preferências e
                    configurações do EVE.
                </p>
            </div>

            <div className="settings-layout">

                <SettingsSidebar
                    activeSection={
                        activeSection
                    }
                    onSectionChange={
                        setActiveSection
                    }
                />

                <div className="settings-content">

                    {activeSection === "general" && (
                        <SettingsGeneral />
                    )}

                    {activeSection === "account" && (
                        <SettingsAccount />
                    )}

                    {activeSection === "institution" && (
                        <SettingsInstitution />
                    )}

                    {activeSection === "security" && (
                        <SettingsSecurity />
                    )}

                    {activeSection === "notifications" && (
                        <SettingsNotifications />
                    )}

                    {activeSection === "appearance" && (
                        <SettingsAppearance />
                    )}

                    {activeSection === "system" && (
                        <SettingsSystem />
                    )}

                    {activeSection !== "general" &&
                    activeSection !== "institution" &&
                    activeSection !== "account" &&
                    activeSection !== "security" &&
                    activeSection !== "notifications" &&
                    activeSection !== "appearance" &&
                    activeSection !== "system" && (
                        <div className="settings-coming-soon">
                            <div className="settings-coming-soon-icon">
                                <Settings2 size={24} />
                            </div>

                            <span className="settings-coming-soon-label">
                                Em desenvolvimento
                            </span>

                            <h2>{activeSectionItem?.label}</h2>

                            <p>
                                {activeSectionItem?.description}
                            </p>
                        </div>
                    )}

                </div>

            </div>

        </main>
    );
};

export default Settings;

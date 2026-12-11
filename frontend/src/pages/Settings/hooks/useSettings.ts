import {
    useState,
} from "react";

import type {
    SettingsSection,
} from "../data/settings";

const useSettings = () => {
    const [
        activeSection,
        setActiveSection,
    ] = useState<SettingsSection>("general");

    return {
        activeSection,
        setActiveSection,
    };
};

export default useSettings;
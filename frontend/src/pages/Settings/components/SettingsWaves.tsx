interface SettingsWavesProps {
    className?: string;
}

const SettingsWaves = ({ className = "" }: SettingsWavesProps) => {
    const offsets = Array.from({ length: 16 }, (_, index) => index);

    const createWavePath = (offset: number) => {
        const y = offset * 1.65;

        return `M -30 ${114 + y}
            C 110 ${133 + y}, 142 ${45 + y}, 280 ${66 + y}
            S 476 ${135 + y}, 610 ${86 + y}
            S 792 ${29 + y}, 906 ${70 + y}
            S 1010 ${116 + y}, 1050 ${69 + y}`;
    };

    const mainPath = createWavePath(0);

    return (
        <svg
            className={`settings-waves ${className}`.trim()}
            viewBox="0 0 1000 190"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
        >
            <defs>
                <linearGradient id="settingsWaveGradient" x1="0" y1="1" x2="1" y2="0">
                    <stop offset="0%" stopColor="var(--primary, #7c3aed)" stopOpacity="0.06" />
                    <stop offset="48%" stopColor="var(--primary, #7c3aed)" stopOpacity="0.78" />
                    <stop offset="100%" stopColor="var(--primary, #7c3aed)" stopOpacity="0.22" />
                </linearGradient>

                <filter id="settingsWaveGlow" x="-30%" y="-60%" width="160%" height="220%">
                    <feGaussianBlur stdDeviation="3" result="waveBlur" />
                    <feMerge>
                        <feMergeNode in="waveBlur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
            </defs>

            {offsets.map((offset) => (
                <path
                    key={offset}
                    d={createWavePath(offset)}
                    fill="none"
                    stroke="url(#settingsWaveGradient)"
                    strokeWidth="0.8"
                    opacity={0.28 + (offset % 4) * 0.06}
                />
            ))}

            <path
                d={mainPath}
                fill="none"
                stroke="var(--primary, #7c3aed)"
                strokeWidth="1.7"
                filter="url(#settingsWaveGlow)"
                opacity="0.9"
            />

            <path
                d={mainPath}
                fill="none"
                stroke="#e9d5ff"
                strokeWidth="0.65"
                opacity="0.78"
            />
        </svg>
    );
};

export default SettingsWaves;

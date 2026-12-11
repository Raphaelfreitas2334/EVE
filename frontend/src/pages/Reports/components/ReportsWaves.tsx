import "./ReportsWaves.css";

const waveOffsets = Array.from({ length: 25 }, (_, index) => index);

const ReportsWaves = () => (
    <div className="reports-waves" aria-hidden="true">
        <svg
            viewBox="0 0 600 230"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <defs>
                <linearGradient id="reportsWaveGradient" x1="0" y1="1" x2="1" y2="0">
                    <stop className="reports-wave-stop-start" offset="0%" />
                    <stop className="reports-wave-stop-mid" offset="52%" />
                    <stop className="reports-wave-stop-end" offset="100%" />
                </linearGradient>
                <filter id="reportsWaveGlow" x="-30%" y="-60%" width="160%" height="220%">
                    <feGaussianBlur stdDeviation="4" result="blur" />
                    <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
            </defs>

            {waveOffsets.map((index) => {
                const offset = index * 2.05;

                return (
                    <path
                        key={index}
                        d={`M -10 ${154 + offset * 0.45}
                            C 50 ${151 + offset * 0.4}, 84 ${42 + offset * 0.38}, 146 ${64 + offset * 0.42}
                            S 235 ${164 + offset * 0.38}, 306 ${159 + offset * 0.25}
                            S 406 ${43 + offset * 0.44}, 466 ${55 + offset * 0.5}
                            S 553 ${144 + offset * 0.35}, 610 ${112 + offset * 0.45}`}
                        className="reports-wave-line"
                        stroke="url(#reportsWaveGradient)"
                        strokeWidth="0.9"
                        opacity={0.2 + (index % 5) * 0.055}
                    />
                );
            })}

            <path
                d="M -10 154 C 50 151, 84 42, 146 64 S 235 164, 306 159 S 406 43, 466 55 S 553 144, 610 112"
                className="reports-wave-main-glow"
                filter="url(#reportsWaveGlow)"
            />
            <path
                d="M -10 154 C 50 151, 84 42, 146 64 S 235 164, 306 159 S 406 43, 466 55 S 553 144, 610 112"
                className="reports-wave-main-line"
            />
        </svg>
    </div>
);

export default ReportsWaves;


import "./SidebarWaves.css";

export default function SidebarWaves() {
  return (
    <div className="sidebar-waves" aria-hidden="true">
      <svg
        viewBox="0 0 118 255"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id="neonGlow">
            <feGaussianBlur stdDeviation="2.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <linearGradient id="neonLine" className="sidebar-wave-gradient">
            <stop offset="0%" stopOpacity="0.2" />
            <stop offset="55%" stopOpacity="0.9" />
            <stop offset="100%" stopOpacity="0.45" />
          </linearGradient>
        </defs>

        {/* Linhas paralelas que formam o leque */}
        {Array.from({ length: 23 }, (_, i) => {
          const offset = i * 2.15;

          return (
            <path
              key={i}
              d={`
                M -8 ${176 + offset * 0.35}
                C 16 ${194 + offset * 0.4},
                  28 ${199 + offset * 0.3},
                  46 ${180 + offset * 0.25}
                C 72 ${153 + offset * 0.1},
                  91 ${76 + offset * 0.65},
                  126 ${22 + offset * 1.1}
              `}
              className="sidebar-wave-line"
              fill="none"
              stroke="url(#neonLine)"
              strokeWidth="0.65"
              opacity={0.35 + (i % 5) * 0.09}
            />
          );
        })}

        {/* Brilho da curva principal */}
        <path
          d="M -8 176 C 16 194, 28 199, 46 180 C 72 153, 91 76, 126 22"
          className="sidebar-wave-glow"
          fill="none"
          strokeWidth="2"
          filter="url(#neonGlow)"
        />

        {/* Traçado principal */}
        <path
          d="M -8 176 C 16 194, 28 199, 46 180 C 72 153, 91 76, 126 22"
          className="sidebar-wave-highlight"
          fill="none"
          strokeWidth="0.85"
        />
      </svg>
    </div>
  );
}

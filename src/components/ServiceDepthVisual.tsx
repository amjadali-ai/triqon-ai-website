import { useReducedMotion } from "framer-motion";

interface ServiceDepthVisualProps {
  serviceId: string;
}

/**
 * Lightweight, zero-WebGL isometric 3D micro-scenes for service cards.
 * Uses pure SVG geometry, respects prefers-reduced-motion, and is hidden from screen readers.
 */
export function ServiceDepthVisual({ serviceId }: ServiceDepthVisualProps) {
  const prefersReducedMotion = useReducedMotion();

  const hoverShift = prefersReducedMotion
    ? ""
    : "transition-transform duration-300 ease-out group-hover:-translate-y-1";

  const hoverLiftHigh = prefersReducedMotion
    ? ""
    : "transition-transform duration-300 ease-out group-hover:-translate-y-2";

  if (serviceId === "ai-automation") {
    return (
      <div
        aria-hidden="true"
        className="w-24 h-16 shrink-0 flex items-center justify-center"
      >
        <svg viewBox="0 0 112 72" className="w-full h-full overflow-visible" fill="none">
          <polygon
            points="56,42 96,56 56,70 16,56"
            fill="#EBF0E8"
            stroke="#2D483F"
            strokeOpacity="0.3"
            strokeWidth="1"
          />
          <g className={hoverShift}>
            <polygon
              points="56,26 96,40 56,54 16,40"
              fill="#FAF8F3"
              stroke="#2D483F"
              strokeOpacity="0.45"
              strokeWidth="1.1"
            />
            <path
              d="M36 40 L56 33 L76 40"
              stroke="#B86449"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <circle cx="36" cy="40" r="2.5" fill="#2D483F" />
            <circle cx="56" cy="33" r="2.5" fill="#B86449" />
            <circle cx="76" cy="40" r="2.5" fill="#2D483F" />
          </g>
          <polygon
            points="56,10 88,21 56,32 24,21"
            fill="#2D483F"
            fillOpacity="0.12"
            stroke="#2D483F"
            strokeWidth="1.2"
            className={hoverLiftHigh}
          />
        </svg>
      </div>
    );
  }

  if (serviceId === "software-dev") {
    return (
      <div
        aria-hidden="true"
        className="w-24 h-16 shrink-0 flex items-center justify-center"
      >
        <svg viewBox="0 0 112 72" className="w-full h-full overflow-visible" fill="none">
          {/* Base infrastructure / database layer */}
          <polygon
            points="56,44 96,57 56,70 16,57"
            fill="#EBF0E8"
            stroke="#2D483F"
            strokeOpacity="0.38"
            strokeWidth="1"
          />
          {/* Middle API & backend services layer */}
          <g className={hoverShift}>
            <polygon
              points="56,28 94,41 56,54 18,41"
              fill="#FAF8F3"
              stroke="#2D483F"
              strokeOpacity="0.55"
              strokeWidth="1.1"
            />
            <line
              x1="40"
              y1="41"
              x2="72"
              y2="41"
              stroke="#6D7D69"
              strokeWidth="1.2"
              strokeDasharray="2.5 2.5"
            />
            <rect
              x="49"
              y="36"
              width="14"
              height="10"
              rx="2"
              fill="#F7EAE5"
              stroke="#B86449"
              strokeWidth="1.1"
            />
          </g>
          {/* Top application interface plane */}
          <g className={hoverLiftHigh}>
            <polygon
              points="56,10 92,23 56,36 20,23"
              fill="#2D483F"
              fillOpacity="0.1"
              stroke="#2D483F"
              strokeWidth="1.2"
            />
            <path
              d="M46 21 L41 23 L46 25 M66 21 L71 23 L66 25"
              stroke="#B86449"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <line
              x1="54"
              y1="26"
              x2="58"
              y2="20"
              stroke="#2D483F"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
          </g>
        </svg>
      </div>
    );
  }

  if (serviceId === "generative-ai") {
    return (
      <div
        aria-hidden="true"
        className="w-24 h-16 shrink-0 flex items-center justify-center"
      >
        <svg viewBox="0 0 112 72" className="w-full h-full overflow-visible" fill="none">
          <polygon
            points="56,44 92,58 56,70 20,58"
            fill="#F7EAE5"
            stroke="#B86449"
            strokeOpacity="0.4"
            strokeWidth="1"
          />
          <g
            className={
              prefersReducedMotion
                ? ""
                : "transition-transform duration-300 ease-out group-hover:-translate-y-1.5"
            }
          >
            <polygon
              points="56,10 80,21 56,32 32,21"
              fill="#FAF8F3"
              stroke="#B86449"
              strokeWidth="1.2"
            />
            <polygon
              points="32,21 56,32 56,54 32,43"
              fill="#F7EAE5"
              stroke="#B86449"
              strokeOpacity="0.7"
              strokeWidth="1.1"
            />
            <polygon
              points="80,21 56,32 56,54 80,43"
              fill="#2D483F"
              fillOpacity="0.14"
              stroke="#2D483F"
              strokeOpacity="0.55"
              strokeWidth="1.1"
            />
            <circle cx="56" cy="21" r="3" fill="#B86449" />
          </g>
        </svg>
      </div>
    );
  }

  if (serviceId === "data-science") {
    return (
      <div
        aria-hidden="true"
        className="w-24 h-16 shrink-0 flex items-center justify-center"
      >
        <svg viewBox="0 0 112 72" className="w-full h-full overflow-visible" fill="none">
          <polygon
            points="56,44 98,58 56,70 14,58"
            fill="#EBF0E8"
            stroke="#6D7D69"
            strokeOpacity="0.35"
            strokeWidth="1"
          />
          <g className={hoverShift}>
            <polygon points="34,42 44,46 34,50 24,46" fill="#FAF8F3" stroke="#2D483F" strokeWidth="1" />
            <polygon points="24,46 34,50 34,60 24,56" fill="#EBF0E8" stroke="#2D483F" strokeOpacity="0.5" strokeWidth="1" />
            <polygon points="44,46 34,50 34,60 44,56" fill="#6D7D69" fillOpacity="0.35" stroke="#2D483F" strokeOpacity="0.5" strokeWidth="1" />

            <polygon points="56,30 66,34 56,38 46,34" fill="#FAF8F3" stroke="#2D483F" strokeWidth="1" />
            <polygon points="46,34 56,38 56,60 46,56" fill="#EBF0E8" stroke="#2D483F" strokeOpacity="0.6" strokeWidth="1" />
            <polygon points="66,34 56,38 56,60 66,56" fill="#2D483F" fillOpacity="0.24" stroke="#2D483F" strokeOpacity="0.6" strokeWidth="1" />

            <polygon points="78,16 88,20 78,24 68,20" fill="#F7EAE5" stroke="#B86449" strokeWidth="1.1" />
            <polygon points="68,20 78,24 78,56 68,52" fill="#F7EAE5" stroke="#B86449" strokeOpacity="0.65" strokeWidth="1" />
            <polygon points="88,20 78,24 78,56 88,52" fill="#B86449" fillOpacity="0.32" stroke="#B86449" strokeOpacity="0.65" strokeWidth="1" />
          </g>
        </svg>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="w-24 h-16 shrink-0 flex items-center justify-center"
    >
      <svg viewBox="0 0 112 72" className="w-full h-full overflow-visible" fill="none">
        <polygon
          points="56,46 96,59 56,70 16,59"
          fill="#F7EAE5"
          stroke="#B86449"
          strokeOpacity="0.3"
          strokeWidth="1"
        />
        <g className={hoverShift}>
          <polygon
            points="36,42 56,49 36,56 16,49"
            fill="#FAF8F3"
            stroke="#2D483F"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          <polygon
            points="58,30 78,37 58,44 38,37"
            fill="#FAF8F3"
            stroke="#2D483F"
            strokeOpacity="0.65"
            strokeWidth="1.1"
          />
          <polygon
            points="78,16 98,23 78,30 58,23"
            fill="#B86449"
            fillOpacity="0.16"
            stroke="#B86449"
            strokeWidth="1.2"
          />
          <path
            d="M34 48 Q56 26 78 22"
            stroke="#2D483F"
            strokeWidth="1.4"
            strokeDasharray="3 3"
            strokeLinecap="round"
          />
          <circle cx="78" cy="22" r="3" fill="#B86449" />
        </g>
      </svg>
    </div>
  );
}

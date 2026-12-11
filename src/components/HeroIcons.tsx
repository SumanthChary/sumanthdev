/**
 * The hero's two marks, drawn for this site instead of borrowing OS emoji: a cream-and-coral
 * rocket that idles with a flickering flame, and a sage banknote whose wings flap. Both size with
 * the surrounding text (1em box) and sit still for visitors who prefer reduced motion.
 */

export function RocketIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={`hero-icon rocket-icon ${className ?? ""}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="rk-body" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fffaf3" />
          <stop offset="0.6" stopColor="#f7e6d2" />
          <stop offset="1" stopColor="#e9cdb0" />
        </linearGradient>
        <linearGradient id="rk-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffe9d8" />
          <stop offset="1" stopColor="#f08a5d" />
        </linearGradient>
        <linearGradient id="rk-flame" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd25e" />
          <stop offset="1" stopColor="#ee5a2c" />
        </linearGradient>
      </defs>
      {/* exhaust puffs, outside the rotation so they trail down-left */}
      <circle className="rk-puff" cx="11" cy="54" r="3.4" fill="#f6dcc6" />
      <circle className="rk-puff rk-puff-2" cx="5.5" cy="59" r="2.3" fill="#f6dcc6" />
      <g transform="rotate(45 32 32) translate(0 -1) scale(0.94) translate(2 2)">
        <g className="rk-flame">
          <path d="M26.5 49 C26.5 57 32 63 32 63 C32 63 37.5 57 37.5 49 Z" fill="url(#rk-flame)" />
          <path d="M29.6 49 C29.6 54 32 57.5 32 57.5 C32 57.5 34.4 54 34.4 49 Z" fill="#fff3c2" />
        </g>
        <path
          d="M22 33 L12.5 43.5 L12.5 50 L23 45 Z"
          fill="#e5502a"
          stroke="#2a211c"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M42 33 L51.5 43.5 L51.5 50 L41 45 Z"
          fill="#c93f1c"
          stroke="#2a211c"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <rect x="25.5" y="45" width="13" height="5" rx="1.6" fill="#2a211c" />
        <path
          d="M32 4.5 C42.5 13 44.6 25.5 43.4 36 L41.4 46 L22.6 46 L20.6 36 C19.4 25.5 21.5 13 32 4.5 Z"
          fill="url(#rk-body)"
          stroke="#2a211c"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <path
          d="M32 4.5 C37.6 9 40.8 13.8 42.2 18.6 L21.8 18.6 C23.2 13.8 26.4 9 32 4.5 Z"
          fill="#e5502a"
          stroke="#2a211c"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <path d="M21.3 38.2 L42.7 38.2 L42.3 41.4 L21.7 41.4 Z" fill="#e5502a" />
        <circle cx="32" cy="28" r="6.6" fill="#2a211c" />
        <circle cx="32" cy="28" r="4.5" fill="url(#rk-glass)" />
        <circle cx="30.4" cy="26.4" r="1.4" fill="#fff" opacity="0.9" />
        <path
          d="M26 12 C25 16 24.4 22 24.6 30"
          stroke="#fff"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.8"
          fill="none"
        />
      </g>
    </svg>
  );
}

export function MoneyIcon({ className }: { className?: string }) {
  const wing = (
    <>
      <path
        d="M17 31 C10 22 3.5 21 1.8 25 C5.5 26 7.6 27.6 8.8 29.6 C4.6 29.6 2.4 31.6 2.6 34.2 C6.8 33.4 9.4 34 11.4 35.4 C8.4 36.8 7.4 38.8 8.2 41 C12 39 15.4 38.6 18.5 39 Z"
        fill="#fff7ec"
        stroke="#2a211c"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M8.8 29.6 C12 30.6 14.6 32 16.6 33.6 M11.4 35.4 C13.6 35.8 15.6 36.4 17.4 37.2"
        stroke="#d9c3ab"
        strokeWidth="1.3"
        fill="none"
        strokeLinecap="round"
      />
    </>
  );
  return (
    <svg
      viewBox="0 0 64 64"
      className={`hero-icon money-icon ${className ?? ""}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="mn-bill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a7dcb2" />
          <stop offset="1" stopColor="#5fae73" />
        </linearGradient>
      </defs>
      <g className="mn-float">
        <g className="mn-wing mn-wing-l">{wing}</g>
        <g className="mn-wing mn-wing-r" transform="translate(64 0) scale(-1 1)">
          {wing}
        </g>
        <g transform="rotate(-10 32 33)">
          <rect
            x="13.5"
            y="21"
            width="37"
            height="24"
            rx="3.4"
            fill="#4b9460"
            stroke="#2a211c"
            strokeWidth="2.2"
            transform="translate(1.6 2.4)"
          />
          <rect
            x="13.5"
            y="21"
            width="37"
            height="24"
            rx="3.4"
            fill="url(#mn-bill)"
            stroke="#2a211c"
            strokeWidth="2.2"
          />
          <rect
            x="17"
            y="24.4"
            width="30"
            height="17.2"
            rx="2"
            fill="none"
            stroke="#2f6b3e"
            strokeWidth="1.2"
            opacity="0.55"
          />
          <circle cx="32" cy="33" r="6.6" fill="#dff3e3" stroke="#2f6b3e" strokeWidth="1.4" />
          <path
            d="M34.6 29.6 C33.6 28.6 30 28.4 29.6 30.6 C29.2 32.8 34.8 32.4 34.6 35 C34.4 37.4 30.6 37.4 29.2 36.2 M32 27.2 L32 38.8"
            stroke="#2f6b3e"
            strokeWidth="1.7"
            fill="none"
            strokeLinecap="round"
          />
          <circle cx="19.5" cy="27" r="1.3" fill="#2f6b3e" opacity="0.5" />
          <circle cx="44.5" cy="39" r="1.3" fill="#2f6b3e" opacity="0.5" />
        </g>
      </g>
    </svg>
  );
}

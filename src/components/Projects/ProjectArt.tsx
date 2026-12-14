import type { Project } from "../../types";

function Schedule() {
  const shifts = [
    [0, 0, 3],
    [4, 0, 2],
    [1, 1, 4],
    [6, 1, 1],
    [0, 2, 2],
    [3, 2, 4],
    [1, 3, 2],
    [4, 3, 2],
  ];
  return (
    <g transform="rotate(-7)">
      <rect x="-131" y="-77" width="262" height="164" rx="14" fill="#326fc1" />
      <rect x="-131" y="-84" width="262" height="164" rx="14" fill="#edf8ff" />
      <path d="M-131-45v-25q0-14 14-14h234q14 0 14 14v25" fill="#1856bd" />
      {[-90, 90].map((x) => (
        <rect key={x} x={x} y="-94" width="9" height="24" rx="4" fill="#a7eaff" />
      ))}
      <g fontSize="12" fontWeight="700" fill="#35518b" textAnchor="middle">
        {Array.from("LMXJVSD").map((day, i) => (
          <text key={day} x={i * 34 - 102} y="-23">
            {day}
          </text>
        ))}
      </g>
      {shifts.map(([col, row, length], i) => (
        <rect
          key={i}
          x={col * 34 - 118}
          y={row * 21 - 12}
          width={34 * length - 4}
          height="15"
          rx="5"
          fill={["#5294fa", "#45d4be", "#9d87f7"][i % 3]}
        />
      ))}
      <circle cx="112" cy="50" r="36" fill="#053665" stroke="#9affdf" strokeWidth="4" />
      <path
        d="m97 51 10 10 20-23"
        stroke="#9affdf"
        strokeWidth="7"
        strokeLinecap="round"
        fill="none"
      />
    </g>
  );
}

function Elite() {
  return (
    <g fill="none" stroke="url(#gold)">
      <defs>
        <linearGradient id="gold">
          <stop stopColor="#f89045" />
          <stop offset=".35" stopColor="#ffedb9" />
          <stop offset=".65" stopColor="#e99634" />
          <stop offset="1" stopColor="#fff7c0" />
        </linearGradient>
      </defs>
      <circle r="82" strokeWidth="2" />
      <circle r="90" opacity=".6" strokeDasharray="1 5" />
      <path d="M-194 59C-85 87 18-99 103-71S-62 119-108 53 73-43 189 15" strokeWidth="10" />
      <path d="m0-60 12 45 39 15-39 14L0 59-12 14-51 0l39-15Z" fill="url(#gold)" />
      <path d="M-130-55v26m-13-13h26M130 41v26m-13-13h26" strokeWidth="3" />
    </g>
  );
}

function Movement() {
  return (
    <g>
      <circle r="80" fill="#0b534e" stroke="#6bffe4" />
      <circle r="95" fill="none" stroke="#adfff3" opacity=".45" strokeDasharray="4 5" />
      {Array.from({ length: 19 }, (_, i) => (
        <path
          key={i}
          d={`M-300 ${-45 + i * 5} C-148 ${134 - i * 4} -80 ${-180 + i * 5} 0 0 S143 ${-130 + i * 12} 300 ${-45 + i * 5}`}
          stroke="#8fffea"
          strokeWidth="1.5"
          opacity=".68"
          fill="none"
        />
      ))}
      <path
        d="m-74 0 33 0 17-28 24 83 21-111 18 56h35"
        stroke="white"
        strokeWidth="7"
        strokeLinejoin="round"
        fill="none"
      />
    </g>
  );
}

function Shop() {
  return (
    <g transform="rotate(9)">
      <defs>
        <linearGradient id="bag" x2="1" y2="1">
          <stop stopColor="#fff0ff" />
          <stop offset="1" stopColor="#ae85ff" />
        </linearGradient>
      </defs>
      <path d="M-43-28v-25a43 43 0 0 1 86 0v25" stroke="#f8d7ff" strokeWidth="9" fill="none" />
      <path d="M-77-46H89l18 119-27 12H-77" fill="#7953d9" />
      <path d="M-77-46H72L86 85H-91Z" fill="url(#bag)" />
      <path
        d="M-40-23q40 74 80 0"
        fill="none"
        stroke="#5435aa"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <g transform="translate(89 46) rotate(-23)">
        <circle r="39" fill="#452790" stroke="#f892ee" strokeWidth="3" />
        <path d="M-13 15 13-15" stroke="#ffb5ec" strokeWidth="6" strokeLinecap="round" />
        <circle cx="-12" cy="-12" r="6" fill="#ffb5ec" />
        <circle cx="12" cy="12" r="6" fill="#ffb5ec" />
      </g>
    </g>
  );
}

const artwork = { schedule: Schedule, elite: Elite, movement: Movement, shop: Shop };

export default function ProjectArt({ kind }: { kind: NonNullable<Project["art"]> }) {
  const Illustration = artwork[kind];
  return (
    <div className="project-art" data-art={kind} aria-hidden="true">
      <svg viewBox="-270 -120 540 240">
        <Illustration />
      </svg>
    </div>
  );
}

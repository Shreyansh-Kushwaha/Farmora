// Inline SVG path from lucide-react's Leaf icon, rendered with fill so the
// leaves read clearly against the hero's leaf-tinted gradient instead of
// disappearing as a hollow outline.
function LeafShape({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
      aria-hidden
    >
      <path
        fill="currentColor"
        d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19.2 2.96c.5 6.97-3.98 13.04-9.2 13.04Z"
        opacity="0.85"
      />
      <path
        fill="currentColor"
        d="M2 21c0-3 1.85-5.36 5.08-6"
        opacity="0"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// Deterministic config — no Math.random at render time so SSR + client match.
const LEAVES = [
  { left: 4,  size: 28, duration: 14, delay: 0,  color: "text-leaf-500", opacity: 0.75 },
  { left: 13, size: 22, duration: 18, delay: 4,  color: "text-leaf-600", opacity: 0.6 },
  { left: 21, size: 36, duration: 12, delay: 7,  color: "text-leaf-400", opacity: 0.65 },
  { left: 31, size: 24, duration: 20, delay: 2,  color: "text-leaf-700", opacity: 0.7 },
  { left: 41, size: 32, duration: 15, delay: 9,  color: "text-leaf-500", opacity: 0.65 },
  { left: 50, size: 26, duration: 17, delay: 5,  color: "text-leaf-600", opacity: 0.7 },
  { left: 60, size: 34, duration: 13, delay: 11, color: "text-soil-500", opacity: 0.55 },
  { left: 69, size: 24, duration: 19, delay: 1,  color: "text-leaf-400", opacity: 0.7 },
  { left: 78, size: 28, duration: 16, delay: 6,  color: "text-leaf-500", opacity: 0.65 },
  { left: 86, size: 22, duration: 21, delay: 3,  color: "text-leaf-700", opacity: 0.6 },
  { left: 94, size: 30, duration: 14, delay: 8,  color: "text-leaf-600", opacity: 0.7 },
];

export function FloatingLeaves() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {LEAVES.map((l, i) => (
        <LeafShape
          key={i}
          className={`absolute animate-leaf-fall ${l.color}`}
          style={{
            left: `${l.left}%`,
            top: 0,
            width: l.size,
            height: l.size,
            opacity: l.opacity,
            animationDuration: `${l.duration}s`,
            animationDelay: `-${l.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

export function ScalesIcon({ className = "h-5 w-5" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 3v18" />
      <path d="M8 21h8" />
      <path d="M4 7h16" />
      <path d="M6 7l-2.5 6a3.5 3.5 0 0 0 5 0L6 7z" />
      <path d="M18 7l-2.5 6a3.5 3.5 0 0 0 5 0L18 7z" />
    </svg>
  );
}

export default function LegalTicker({ t }) {
  const items = t.ticker || [];
  const doubled = [...items, ...items];

  return (
    <div
      aria-label="Legal services highlight ticker"
      className="relative overflow-hidden border-y border-[#B8964F]/30 bg-[#112442] py-3.5 text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#112442] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#112442] to-transparent"
      />

      <div className="marquee-track flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
        {doubled.map((label, idx) => (
          <div key={`${label}-${idx}`} className="inline-flex items-center gap-3">
            <ScalesIcon className="h-4 w-4 shrink-0 text-[#E5CC91] animate-scales-sway" />
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F7F5F0] sm:text-sm">
              {label}
            </span>
            <span aria-hidden="true" className="ml-4 h-1 w-1 rounded-full bg-[#B8964F]" />
          </div>
        ))}
      </div>
    </div>
  );
}

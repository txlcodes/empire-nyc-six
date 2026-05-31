export default function Logo({ light = false }: { light?: boolean }) {
  const main = light ? "text-white" : "text-midnight";
  const sub = light ? "text-white/60" : "text-steel";

  return (
    <span className="flex items-center gap-3">
      {/* Art-deco Empire State silhouette */}
      <span className="relative grid place-items-center h-11 w-11 bg-midnight-grad rounded-sm ring-1 ring-gold-500/40">
        <svg
          viewBox="0 0 24 32"
          className="h-7 w-7"
          fill="none"
          aria-hidden="true"
        >
          {/* spire */}
          <line x1="12" y1="2" x2="12" y2="7" stroke="#e7c269" strokeWidth="1.2" strokeLinecap="round" />
          {/* tiered tower */}
          <path
            d="M9 7h6v3h-2v2h4v4h-3v3h5v11H6V19h5v-3H8v-4h4v-2H9z"
            fill="#e7c269"
          />
        </svg>
      </span>
      <span className="leading-none">
        <span
          className={`block font-display text-lg tracking-[0.12em] ${main}`}
          style={{ fontWeight: 700 }}
        >
          EMPIRE
        </span>
        <span className={`mt-0.5 block text-[9.5px] tracking-[0.26em] uppercase ${sub}`}>
          NYC Plumbers · Drain &amp; Sewer
        </span>
      </span>
    </span>
  );
}

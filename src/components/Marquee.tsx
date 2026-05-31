const items = [
  "Drain Cleaning",
  "Sewer Cleaning",
  "Hydro-Jetting",
  "Camera Inspection",
  "Emergency Plumbing",
  "Open 24 Hours",
  "5-Star Rated",
  "Serving All of NYC",
];

export default function Marquee() {
  return (
    <div className="bg-midnight py-4 overflow-hidden border-y border-gold-500/20">
      <div className="flex w-max animate-marquee">
        {[...items, ...items].map((item, i) => (
          <div key={i} className="flex items-center shrink-0">
            <span className="px-8 text-[13px] tracking-[0.18em] uppercase text-white/80">
              {item}
            </span>
            <span className="h-1 w-1 rounded-full bg-gold-400" />
          </div>
        ))}
      </div>
    </div>
  );
}

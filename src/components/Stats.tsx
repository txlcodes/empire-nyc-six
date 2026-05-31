import { stats } from "@/lib/site";
import Reveal from "./Reveal";

export default function Stats() {
  return (
    <section className="bg-midnight-grad py-16 border-y border-gold-500/20">
      <div className="container-x grid grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-6 lg:divide-x divide-white/10">
        {stats.map((s, i) => (
          <Reveal
            key={s.label}
            delay={((i % 4) + 1) as 1 | 2 | 3 | 4}
            className="text-center"
          >
            <div className="font-display text-4xl sm:text-5xl text-gold-grad">
              {s.value}
            </div>
            <div className="mt-2 text-[11px] tracking-[0.2em] uppercase text-white/55">
              {s.label}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

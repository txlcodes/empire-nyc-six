import Image from "next/image";
import {
  Waves,
  Pipette,
  Siren,
  Wrench,
  Flame,
  ShowerHead,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import { services } from "@/lib/site";
import Reveal from "./Reveal";

const icons: Record<string, LucideIcon> = {
  Waves,
  Pipette,
  Siren,
  Wrench,
  Flame,
  ShowerHead,
};

export default function Services() {
  return (
    <section id="services" className="py-28 bg-paper">
      <div className="container-x">
        <Reveal className="max-w-2xl mx-auto text-center">
          <span className="deco-rule kicker text-gold-600">What We Do</span>
          <h2 className="mt-4 text-4xl sm:text-5xl text-midnight">
            Drain, sewer &amp; full-service plumbing
          </h2>
          <p className="mt-5 text-lg text-steel">
            Specialists in the tough jobs — and equipped for everything else your
            home or business needs, day or night.
          </p>
        </Reveal>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => {
            const Icon = icons[s.icon] ?? Wrench;
            return (
              <Reveal
                key={s.title}
                delay={((i % 3) + 1) as 1 | 2 | 3}
                className="group bg-white border border-navy-100 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card overflow-hidden"
              >
                <div className="relative h-44 overflow-hidden">
                  <Image
                    src={s.img}
                    alt={s.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-midnight/70 to-transparent" />
                  <span className="absolute bottom-3 left-3 grid place-items-center h-11 w-11 bg-gold-grad text-midnight">
                    <Icon className="h-5 w-5" />
                  </span>
                </div>
                <div className="p-7">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-xl text-midnight">{s.title}</h3>
                    <ArrowUpRight className="h-5 w-5 text-navy-200 group-hover:text-gold-500 transition-colors shrink-0 mt-1" />
                  </div>
                  <p className="mt-3 text-[15px] leading-relaxed text-steel">
                    {s.desc}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

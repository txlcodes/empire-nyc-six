import Image from "next/image";
import {
  Star,
  Clock,
  Pipette,
  BadgeCheck,
  Phone,
  type LucideIcon,
} from "lucide-react";
import { reasons, site } from "@/lib/site";
import Reveal from "./Reveal";

const icons: Record<string, LucideIcon> = { Star, Clock, Pipette, BadgeCheck };

export default function Why() {
  return (
    <section id="why" className="py-28 bg-white overflow-hidden">
      <div className="container-x grid lg:grid-cols-2 gap-16 items-center">
        <Reveal className="relative order-2 lg:order-1">
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src="/images/plumber.jpg"
              alt="Empire NYC Plumbers drain and sewer specialist"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-gold-500/30" />
          </div>
          <div className="absolute -bottom-px -right-px bg-midnight px-8 py-6 text-white ring-1 ring-gold-500/40">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-gold-400 text-gold-400" />
              ))}
            </div>
            <div className="mt-2 font-display text-3xl text-gold-grad leading-none">5.0 Rated</div>
            <div className="mt-1 text-[11px] tracking-[0.18em] uppercase text-white/60">
              {site.reviewCount} reviews
            </div>
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <Reveal>
            <span className="deco-rule kicker text-gold-600">Why Empire</span>
            <h2 className="mt-4 text-4xl sm:text-5xl text-midnight">
              The name NYC trusts
              <br />
              <span className="text-gold-grad">for the tough jobs.</span>
            </h2>
            <p className="mt-6 text-lg text-steel leading-relaxed">
              When a drain won&apos;t clear or a sewer line backs up, you want a
              specialist — not a generalist. That&apos;s Empire: skilled, honest
              and available the moment you need us.
            </p>
          </Reveal>

          <div className="mt-10 grid sm:grid-cols-2 gap-x-8 gap-y-8">
            {reasons.map((r, i) => {
              const Icon = icons[r.icon] ?? Star;
              return (
                <Reveal key={r.title} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                  <span className="grid place-items-center h-12 w-12 bg-midnight text-gold-400">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-lg text-midnight">{r.title}</h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-steel">
                    {r.desc}
                  </p>
                </Reveal>
              );
            })}
          </div>

          <Reveal className="mt-10" delay={2}>
            <a
              href={site.phoneHref}
              className="inline-flex items-center gap-2 bg-midnight px-7 py-3.5 text-sm font-semibold tracking-wide text-white transition-colors hover:bg-midnight-2"
            >
              <Phone className="h-4 w-4 text-gold-400" /> Call {site.phone}
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

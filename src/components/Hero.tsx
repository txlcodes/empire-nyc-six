import Image from "next/image";
import { Phone, Star, ArrowRight } from "lucide-react";
import { site } from "@/lib/site";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex items-center overflow-hidden bg-midnight"
    >
      <div className="absolute inset-0">
        <Image
          src="/images/hero.jpg"
          alt="Empire NYC Plumbers technician at work"
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-midnight via-midnight/90 to-midnight/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-midnight via-transparent to-midnight/50" />
      </div>

      {/* Deco top rule */}
      <div className="absolute top-28 left-0 right-0 hidden lg:block">
        <div className="container-x">
          <div className="h-px w-full bg-gradient-to-r from-gold-500/50 via-gold-500/10 to-transparent" />
        </div>
      </div>

      <div className="container-x relative z-10 pt-36 pb-24">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2.5 border border-gold-500/40 bg-gold-500/10 px-4 py-1.5 backdrop-blur">
            <span className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-gold-400 text-gold-400" />
              ))}
            </span>
            <span className="text-sm font-semibold text-gold-300">
              {site.rating} · {site.reviewCount} reviews · Open 24/7
            </span>
          </div>

          <h1 className="mt-7 text-white text-[2.9rem] leading-[1.05] sm:text-6xl lg:text-[4.4rem]">
            NYC&apos;s drain &amp; sewer
            <br />
            specialists, <span className="text-gold-grad">around the clock.</span>
          </h1>

          <p className="mt-7 max-w-xl text-lg text-white/80 leading-relaxed">
            Empire NYC Plumbers is Harlem&apos;s 5-star drain &amp; sewer cleaning
            team — clearing the toughest blockages and handling any plumbing
            emergency, 24 hours a day, every day of the year.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row gap-4">
            <a
              href={site.phoneHref}
              className="group inline-flex items-center justify-center gap-2.5 bg-gold-grad px-8 py-4 text-base font-bold tracking-wide text-midnight transition-all hover:brightness-110"
            >
              <Phone className="h-5 w-5" />
              {site.phone}
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 border border-white/25 px-8 py-4 text-base font-semibold tracking-wide text-white transition-colors hover:bg-white hover:text-midnight"
            >
              Our Services
              <ArrowRight className="h-5 w-5" />
            </a>
          </div>

          <div className="mt-12 flex flex-wrap gap-x-10 gap-y-3 text-white/70">
            {[
              "Drain & sewer specialists",
              "Open 24 hours, 7 days",
              "5.0 stars · 47 reviews",
            ].map((b) => (
              <span key={b} className="text-[13px] tracking-wide flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-gold-400" />
                {b}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

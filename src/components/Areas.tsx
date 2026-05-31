import Image from "next/image";
import { MapPin, Navigation } from "lucide-react";
import { areas, site } from "@/lib/site";
import Reveal from "./Reveal";

export default function Areas() {
  return (
    <section id="areas" className="py-28 bg-white overflow-hidden">
      <div className="container-x grid lg:grid-cols-2 gap-16 items-center">
        <Reveal>
          <span className="deco-rule kicker text-gold-600">Service Area</span>
          <h2 className="mt-4 text-4xl sm:text-5xl text-midnight">
            Serving Harlem &amp; all of NYC
          </h2>
          <p className="mt-6 text-lg text-steel leading-relaxed max-w-lg">
            Based at 537 W 150th Street in Hamilton Heights, Empire reaches every
            uptown neighborhood fast — and serves the wider city around the clock.
          </p>

          <div className="mt-8 flex flex-wrap gap-2.5">
            {areas.map((a) => (
              <span
                key={a}
                className="inline-flex items-center gap-1.5 border border-navy-100 bg-paper px-4 py-2 text-sm text-midnight transition-colors hover:border-gold-400 hover:text-gold-700"
              >
                <MapPin className="h-3.5 w-3.5 text-gold-500" />
                {a}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4 border border-navy-100 bg-paper p-5">
            <div className="flex-1">
              <div className="kicker text-gold-600 text-[10px]">Our Location</div>
              <div className="mt-1.5 font-semibold text-midnight">{site.address}</div>
            </div>
            <a
              href={site.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-midnight px-5 py-3 text-sm font-semibold tracking-wide text-white transition-colors hover:bg-midnight-2"
            >
              <Navigation className="h-4 w-4 text-gold-400" /> Get Directions
            </a>
          </div>
        </Reveal>

        <Reveal className="relative" delay={1}>
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src="/images/empire.jpg"
              alt="New York City skyline — Empire NYC Plumbers service area"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-midnight/70 to-transparent" />
            <div className="absolute inset-0 ring-1 ring-inset ring-gold-500/30" />
            <div className="absolute bottom-0 inset-x-0 p-6">
              <div className="bg-white/95 backdrop-blur p-5 flex items-center gap-3">
                <span className="grid place-items-center h-11 w-11 bg-gold-grad text-midnight shrink-0">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <div className="font-semibold text-midnight">{site.name}</div>
                  <div className="text-sm text-steel">{site.hours}</div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

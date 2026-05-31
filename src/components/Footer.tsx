import { Phone, MapPin, Clock, Star } from "lucide-react";
import { site, nav, services } from "@/lib/site";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="bg-midnight text-white/60">
      <div className="container-x py-16 grid md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div>
          <Logo light />
          <p className="mt-6 text-sm leading-relaxed">
            {site.tagline}. Drain &amp; sewer cleaning, emergency plumbing and
            full-service repairs across Harlem and all of NYC — open 24 hours,
            7 days a week.
          </p>
          <div className="mt-5 flex items-center gap-1.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-gold-400 text-gold-400" />
            ))}
            <span className="ml-1 text-sm text-white">{site.rating} · {site.reviewCount} reviews</span>
          </div>
        </div>

        <div>
          <h4 className="text-white font-display text-lg">Explore</h4>
          <ul className="mt-5 space-y-3 text-sm">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="hover:text-gold-300 transition-colors">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-display text-lg">Services</h4>
          <ul className="mt-5 space-y-3 text-sm">
            {services.map((s) => (
              <li key={s.title}>
                <a href="#services" className="hover:text-gold-300 transition-colors">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-display text-lg">Contact</h4>
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <Phone className="h-4 w-4 mt-0.5 text-gold-400 shrink-0" />
              <a href={site.phoneHref} className="hover:text-gold-300 transition-colors">
                {site.phone}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="h-4 w-4 mt-0.5 text-gold-400 shrink-0" />
              <a
                href={site.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold-300 transition-colors"
              >
                {site.address}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="h-4 w-4 mt-0.5 text-gold-400 shrink-0" />
              <span>{site.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <p>© {new Date().getFullYear()} {site.full}. All rights reserved.</p>
          <p>Open 24/7 · Serving Harlem &amp; All of NYC</p>
        </div>
      </div>
    </footer>
  );
}

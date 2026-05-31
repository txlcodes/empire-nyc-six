"use client";

import { useEffect, useState } from "react";
import { Phone, Menu, X, Star } from "lucide-react";
import { nav, site } from "@/lib/site";
import Logo from "./Logo";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      {/* Utility bar */}
      <div className="hidden md:block bg-midnight text-white/80 text-[12.5px]">
        <div className="container-x flex items-center justify-between h-9">
          <div className="flex items-center gap-2">
            <span className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-3 w-3 fill-gold-400 text-gold-400" />
              ))}
            </span>
            <span className="tracking-wide text-gold-300">
              {site.rating} · {site.reviewCount} reviews
            </span>
          </div>
          <div className="flex items-center gap-5 tracking-wide">
            <span>{site.address}</span>
            <span className="h-3 w-px bg-white/20" />
            <span className="text-gold-300">{site.hours}</span>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div
        className={`transition-all duration-300 border-b ${
          scrolled
            ? "bg-white/95 backdrop-blur border-navy-100 py-2.5"
            : "bg-white border-transparent py-3.5"
        }`}
      >
        <div className="container-x flex items-center justify-between">
          <a href="#top" className="shrink-0">
            <Logo />
          </a>

          <nav className="hidden lg:flex items-center gap-8">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[14px] font-medium text-midnight/75 hover:text-gold-600 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a
              href={site.phoneHref}
              className="hidden md:inline-flex items-center gap-2 bg-midnight px-5 py-3 text-sm font-semibold tracking-wide text-white transition-colors hover:bg-midnight-2"
            >
              <Phone className="h-4 w-4 text-gold-400" />
              {site.phone}
            </a>
            <button
              aria-label="Toggle menu"
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden grid place-items-center h-10 w-10 text-midnight"
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden fixed inset-x-0 top-[64px] bottom-0 bg-white transition-all duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <nav className="container-x flex flex-col pt-4">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="text-midnight text-lg font-display py-3.5 border-b border-navy-100"
            >
              {item.label}
            </a>
          ))}
          <a
            href={site.phoneHref}
            className="mt-6 flex items-center justify-center gap-2 bg-midnight px-6 py-4 text-base font-semibold tracking-wide text-white"
          >
            <Phone className="h-5 w-5 text-gold-400" /> Call {site.phone}
          </a>
        </nav>
      </div>
    </header>
  );
}

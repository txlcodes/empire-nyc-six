"use client";

import { useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { testimonials, site } from "@/lib/site";

export default function Testimonials() {
  const [i, setI] = useState(0);
  const t = testimonials[i];
  const go = (d: number) =>
    setI((p) => (p + d + testimonials.length) % testimonials.length);

  return (
    <section id="reviews" className="py-28 bg-midnight-grad">
      <div className="container-x max-w-4xl text-center">
        <span className="deco-rule kicker text-gold-400">Reviews</span>
        <h2 className="mt-4 text-4xl sm:text-5xl text-white">
          Rated <span className="text-gold-grad">5.0</span> by NYC
        </h2>
        <div className="mt-4 flex items-center justify-center gap-1">
          {[...Array(5)].map((_, j) => (
            <Star key={j} className="h-5 w-5 fill-gold-400 text-gold-400" />
          ))}
          <span className="ml-2 text-sm text-white/60">{site.reviewCount} reviews</span>
        </div>

        <blockquote className="mt-12 font-display text-2xl sm:text-3xl leading-snug text-white">
          &ldquo;{t.text}&rdquo;
        </blockquote>

        <div className="mt-8">
          <div className="font-semibold tracking-wide text-gold-300">{t.name}</div>
          <div className="text-sm text-white/55 mt-0.5">{t.area}</div>
        </div>

        <div className="mt-10 flex items-center justify-center gap-4">
          <button
            onClick={() => go(-1)}
            aria-label="Previous review"
            className="grid place-items-center h-11 w-11 border border-white/20 text-white hover:bg-gold-grad hover:text-midnight hover:border-transparent transition-colors"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <span className="text-sm tracking-widest text-white/50">
            {String(i + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
          </span>
          <button
            onClick={() => go(1)}
            aria-label="Next review"
            className="grid place-items-center h-11 w-11 border border-white/20 text-white hover:bg-gold-grad hover:text-midnight hover:border-transparent transition-colors"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}

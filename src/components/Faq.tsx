"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { faqs } from "@/lib/site";
import Reveal from "./Reveal";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-28 bg-paper">
      <div className="container-x max-w-3xl">
        <Reveal className="text-center">
          <span className="deco-rule kicker text-gold-600">Good to Know</span>
          <h2 className="mt-4 text-4xl sm:text-5xl text-midnight">
            Frequently asked questions
          </h2>
        </Reveal>

        <Reveal className="mt-14 border-t border-navy-100" delay={1}>
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="border-b border-navy-100">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 py-6 text-left"
                >
                  <span className="text-lg font-semibold text-midnight">{f.q}</span>
                  <span
                    className={`grid place-items-center h-8 w-8 shrink-0 transition-all ${
                      isOpen
                        ? "bg-gold-grad text-midnight rotate-45"
                        : "bg-white border border-navy-100 text-midnight"
                    }`}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>
                <div
                  className="grid transition-all duration-300 ease-out"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <p className="pb-6 text-[15px] leading-relaxed text-steel max-w-2xl">
                      {f.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}

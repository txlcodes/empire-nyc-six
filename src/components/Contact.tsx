"use client";

import { useState } from "react";
import { Phone, MapPin, Clock, Star, CheckCircle2 } from "lucide-react";
import { site, services } from "@/lib/site";

const details = [
  { icon: Phone, label: "Call 24/7", value: site.phone, href: site.phoneHref },
  { icon: MapPin, label: "Location", value: site.address, href: site.mapsHref },
  { icon: Clock, label: "Hours", value: site.hours },
  { icon: Star, label: "Rating", value: `${site.rating} · ${site.reviewCount} reviews` },
];

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="py-28 bg-white">
      <div className="container-x grid lg:grid-cols-2 gap-0 ring-1 ring-navy-100">
        {/* Left */}
        <div className="bg-midnight-grad p-10 sm:p-14 text-white relative overflow-hidden">
          <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-gold-500/10 blur-3xl" />
          <span className="deco-rule kicker text-gold-300 relative">Get In Touch</span>
          <h2 className="mt-4 text-4xl sm:text-5xl relative">
            Got a drain or sewer
            <br />
            <span className="text-gold-grad">emergency?</span>
          </h2>
          <p className="mt-6 text-white/75 max-w-md leading-relaxed relative">
            A real person answers 24/7 and a specialist is on the way. Honest,
            upfront pricing — and the 5-star service NYC counts on.
          </p>

          <a
            href={site.phoneHref}
            className="relative mt-8 inline-flex items-center gap-3 bg-gold-grad px-8 py-4 text-lg font-bold tracking-wide text-midnight transition-all hover:brightness-110"
          >
            <Phone className="h-5 w-5" /> {site.phone}
          </a>

          <div className="mt-12 grid sm:grid-cols-2 gap-8 relative">
            {details.map((d) => {
              const inner = (
                <div className="flex items-start gap-3">
                  <d.icon className="h-5 w-5 text-gold-300 mt-0.5 shrink-0" />
                  <div>
                    <div className="text-[11px] tracking-[0.2em] uppercase text-white/50">
                      {d.label}
                    </div>
                    <div className="mt-1 text-sm text-white">{d.value}</div>
                  </div>
                </div>
              );
              return d.href ? (
                <a key={d.label} href={d.href} className="hover:opacity-80 transition-opacity">
                  {inner}
                </a>
              ) : (
                <div key={d.label}>{inner}</div>
              );
            })}
          </div>
        </div>

        {/* Form */}
        <div className="bg-white p-10 sm:p-14">
          {sent ? (
            <div className="h-full min-h-[420px] flex flex-col items-center justify-center text-center">
              <CheckCircle2 className="h-14 w-14 text-gold-500" />
              <h3 className="mt-5 text-3xl text-midnight">Thank you</h3>
              <p className="mt-3 text-steel max-w-sm">
                We&apos;ll be in touch shortly. For an active emergency, call{" "}
                <a href={site.phoneHref} className="text-gold-600 font-semibold">
                  {site.phone}
                </a>{" "}
                — we&apos;re available right now.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="space-y-5"
            >
              <h3 className="text-3xl text-midnight">Request service</h3>
              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Full Name" name="name" placeholder="Jane Smith" required />
                <Field label="Phone" name="phone" type="tel" placeholder="(646) 555-0123" required />
              </div>
              <Field label="Email" name="email" type="email" placeholder="you@email.com" />
              <div>
                <label className="block text-[11px] tracking-[0.2em] uppercase text-steel mb-2">
                  Service Needed
                </label>
                <select
                  name="service"
                  defaultValue=""
                  className="w-full border border-navy-100 bg-paper px-4 py-3 text-[15px] text-midnight outline-none transition focus:border-gold-400 focus:bg-white"
                >
                  <option value="" disabled>
                    Select a service…
                  </option>
                  {services.map((s) => (
                    <option key={s.title}>{s.title}</option>
                  ))}
                  <option>Other / Not sure</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] tracking-[0.2em] uppercase text-steel mb-2">
                  How can we help?
                </label>
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Describe the issue…"
                  className="w-full border border-navy-100 bg-paper px-4 py-3 text-[15px] text-midnight outline-none transition focus:border-gold-400 focus:bg-white resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-midnight px-6 py-4 text-sm font-semibold tracking-[0.15em] uppercase text-white transition-colors hover:bg-midnight-2"
              >
                Request Service
              </button>
              <p className="text-center text-xs text-steel">
                Open 24/7 · 5.0 stars · Honest upfront pricing
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-[11px] tracking-[0.2em] uppercase text-steel mb-2">
        {label} {required && <span className="text-gold-500">*</span>}
      </label>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        required={required}
        className="w-full border border-navy-100 bg-paper px-4 py-3 text-[15px] text-midnight outline-none transition focus:border-gold-400 focus:bg-white"
      />
    </div>
  );
}

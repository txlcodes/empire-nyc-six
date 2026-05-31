"use client";

import { useEffect, useRef, useState } from "react";
import {
  MessageCircle,
  X,
  Send,
  Phone,
  MessageSquare,
  ChevronLeft,
} from "lucide-react";
import { site } from "@/lib/site";

type Msg = { from: "bot" | "user"; text: string };
type Step =
  | "menu"
  | "emergency"
  | "services"
  | "areas"
  | "lead-name"
  | "lead-phone"
  | "lead-issue"
  | "done";

const QUICK = [
  { key: "emergency", label: "🚨 I have an emergency" },
  { key: "book", label: "📅 Book a visit" },
  { key: "services", label: "🔧 Drain / sewer help" },
  { key: "areas", label: "📍 Areas you cover" },
  { key: "human", label: "📞 Talk to a human" },
];

const smsHref = "sms:+16463496213";

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>("menu");
  const [msgs, setMsgs] = useState<Msg[]>([
    {
      from: "bot",
      text: "👋 Welcome to Empire NYC Plumbers — 5-star rated and open 24/7. How can we help with your drain, sewer or plumbing issue?",
    },
  ]);
  const [input, setInput] = useState("");
  const [lead, setLead] = useState({ name: "", phone: "", issue: "" });
  const [unread, setUnread] = useState(true);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 9e9, behavior: "smooth" });
  }, [msgs, step]);

  const push = (m: Msg) => setMsgs((p) => [...p, m]);
  const botSay = (text: string) => setMsgs((p) => [...p, { from: "bot", text }]);

  function openChat() {
    setOpen(true);
    setUnread(false);
  }

  function handleQuick(key: string, label: string) {
    push({ from: "user", text: label });
    switch (key) {
      case "emergency":
        setStep("emergency");
        botSay(
          "We handle plumbing emergencies any hour — burst pipes, sewer backups, floods and more. The fastest help is a phone call: we answer 24/7 and dispatch a specialist right away. Tap to call below, or leave your details and we'll call you."
        );
        break;
      case "services":
        setStep("services");
        botSay(
          "Drain & sewer cleaning is our specialty — including camera inspection and hydro-jetting for the tough blockages. We also do pipe repair, water heaters and fixtures. Want us to take a look at your issue?"
        );
        break;
      case "areas":
        setStep("areas");
        botSay(
          "We're based at 537 W 150th St in Hamilton Heights and serve all of Harlem and upper Manhattan — West & Central Harlem, Washington Heights, Morningside Heights and beyond — plus the wider NYC area. Are you nearby?"
        );
        break;
      case "book":
        setStep("lead-name");
        botSay("Excellent — let's get you scheduled. What's your name?");
        break;
      case "human":
        setStep("menu");
        botSay(
          "You've got it — the fastest way to a real person is by phone, 24/7. Tap below, or leave your details and we'll reach out."
        );
        break;
    }
  }

  function startLead() {
    setStep("lead-name");
    botSay("Great — what's your name?");
  }

  function handleSend() {
    const val = input.trim();
    if (!val) return;
    push({ from: "user", text: val });
    setInput("");

    if (step === "lead-name") {
      setLead((l) => ({ ...l, name: val }));
      setStep("lead-phone");
      botSay(`Thank you, ${val}. What's the best number to reach you?`);
    } else if (step === "lead-phone") {
      setLead((l) => ({ ...l, phone: val }));
      setStep("lead-issue");
      botSay("Got it. Briefly, what's the plumbing issue?");
    } else if (step === "lead-issue") {
      setLead((l) => ({ ...l, issue: val }));
      setStep("done");
      botSay(
        "Perfect — thank you! Your request is in and we'll reach out promptly. For an active emergency, call or text us right now with the buttons below — we're open 24/7."
      );
    } else {
      botSay(
        "Thank you! For the quickest help, tap an option above or call us directly below — we're available 24/7."
      );
    }
  }

  const showInput = step.startsWith("lead-");
  const inLeadFlow = step.startsWith("lead-") || step === "done";

  return (
    <>
      <button
        onClick={() => (open ? setOpen(false) : openChat())}
        aria-label="Open chat"
        className="fixed bottom-5 left-5 z-50 grid place-items-center h-14 w-14 bg-gold-grad text-midnight shadow-[0_12px_30px_-8px_rgba(212,168,56,0.9)] transition-transform hover:scale-105 active:scale-95"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-7 w-7" />}
        {unread && !open && (
          <span className="absolute -top-1 -right-1 grid place-items-center h-5 w-5 rounded-full bg-midnight text-[11px] font-bold text-gold-300 ring-2 ring-white">
            1
          </span>
        )}
      </button>

      <div
        className={`fixed bottom-24 left-5 z-50 w-[calc(100vw-2.5rem)] max-w-[380px] origin-bottom-left transition-all duration-300 ${
          open
            ? "opacity-100 scale-100 pointer-events-auto"
            : "opacity-0 scale-95 pointer-events-none"
        }`}
      >
        <div className="flex flex-col overflow-hidden bg-paper shadow-2xl ring-1 ring-midnight/10 h-[560px] max-h-[75vh]">
          <div className="bg-midnight-grad p-4 text-white">
            <div className="flex items-center gap-3">
              <span className="grid place-items-center h-10 w-10 bg-white/10">
                <MessageCircle className="h-5 w-5 text-gold-300" />
              </span>
              <div className="leading-tight">
                <div className="font-display text-base tracking-wide">Empire NYC Plumbers</div>
                <div className="flex items-center gap-1.5 text-xs text-gold-300">
                  <span className="h-2 w-2 rounded-full bg-gold-400 animate-pulsedot" />
                  Online now · open 24/7
                </div>
              </div>
            </div>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-navy-50/60">
            {msgs.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[82%] px-4 py-2.5 text-[14px] leading-relaxed ${
                    m.from === "user"
                      ? "bg-midnight text-white"
                      : "bg-white text-midnight shadow-sm"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}

            {step === "menu" && (
              <div className="flex flex-wrap gap-2 pt-1">
                {QUICK.map((q) => (
                  <button
                    key={q.key}
                    onClick={() => handleQuick(q.key, q.label)}
                    className="border border-navy-100 bg-white px-3.5 py-2 text-[13px] font-medium text-midnight transition-colors hover:border-gold-400 hover:text-gold-700"
                  >
                    {q.label}
                  </button>
                ))}
              </div>
            )}

            {(step === "emergency" || step === "services" || step === "areas") && (
              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  onClick={startLead}
                  className="bg-gold-grad px-4 py-2 text-[13px] font-semibold text-midnight"
                >
                  ✅ Yes, contact me
                </button>
                <a
                  href={site.phoneHref}
                  className="border border-navy-100 bg-white px-4 py-2 text-[13px] font-medium text-midnight"
                >
                  📞 Call now
                </a>
                <button
                  onClick={() => {
                    setStep("menu");
                    botSay("Of course — anything else I can help with?");
                  }}
                  className="border border-navy-100 bg-white px-4 py-2 text-[13px] font-medium text-midnight"
                >
                  ← Menu
                </button>
              </div>
            )}

            {step === "done" && (
              <div className="grid grid-cols-2 gap-2 pt-1">
                <a
                  href={site.phoneHref}
                  className="flex items-center justify-center gap-2 bg-gold-grad px-4 py-3 text-sm font-bold text-midnight col-span-2"
                >
                  <Phone className="h-4 w-4" /> Call {site.phone}
                </a>
                <a
                  href={smsHref}
                  className="flex items-center justify-center gap-2 border border-navy-100 bg-white px-4 py-3 text-sm font-medium text-midnight col-span-2"
                >
                  <MessageSquare className="h-4 w-4" /> Text us
                </a>
              </div>
            )}
          </div>

          <div className="border-t border-navy-100 bg-white px-3 py-2 flex items-center gap-2">
            {inLeadFlow && (
              <button
                onClick={() => {
                  setStep("menu");
                  botSay("Back to the menu — what can I help with?");
                }}
                aria-label="Back to menu"
                className="grid place-items-center h-10 w-10 shrink-0 text-gold-600 hover:bg-navy-50"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}
            {showInput ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="flex-1 flex items-center gap-2"
              >
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  autoFocus
                  placeholder={
                    step === "lead-name"
                      ? "Type your name…"
                      : step === "lead-phone"
                      ? "Type your phone…"
                      : "Describe the issue…"
                  }
                  className="flex-1 border border-navy-100 bg-paper px-4 py-2.5 text-sm text-midnight outline-none focus:border-gold-400 focus:bg-white"
                />
                <button
                  type="submit"
                  aria-label="Send"
                  className="grid place-items-center h-10 w-10 shrink-0 bg-gold-grad text-midnight"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            ) : (
              <a
                href={site.phoneHref}
                className="flex-1 flex items-center justify-center gap-2 bg-midnight px-4 py-2.5 text-sm font-semibold tracking-wide text-white"
              >
                <Phone className="h-4 w-4 text-gold-400" /> Call {site.phone} · 24/7
              </a>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

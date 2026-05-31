import { steps } from "@/lib/site";
import Reveal from "./Reveal";

export default function Steps() {
  return (
    <section id="process" className="py-28 bg-paper">
      <div className="container-x">
        <Reveal className="max-w-2xl mx-auto text-center">
          <span className="deco-rule kicker text-gold-600">How It Works</span>
          <h2 className="mt-4 text-4xl sm:text-5xl text-midnight">
            Help in four steps
          </h2>
        </Reveal>

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((p, i) => (
            <Reveal
              key={p.step}
              delay={((i % 4) + 1) as 1 | 2 | 3 | 4}
              className="bg-white border border-navy-100 p-8 transition-all hover:shadow-card hover:-translate-y-1"
            >
              <div className="font-display text-4xl text-gold-grad">{p.step}</div>
              <div className="mt-3 deco-rule" />
              <h3 className="mt-4 text-xl text-midnight">{p.title}</h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-steel">
                {p.desc}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

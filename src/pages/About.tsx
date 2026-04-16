import { Link } from "react-router-dom";
import { ArrowUpRight, Award, Shield, Users, Zap, Globe2, Heart } from "lucide-react";
import Reveal from "@/components/Reveal";

const timeline = [
  { year: "2019", title: "The studio is born", desc: "Started as a 2-person team in San Francisco focused on premium web design." },
  { year: "2021", title: "Performance marketing launched", desc: "Added paid media to scale clients beyond launch — first 7-figure account." },
  { year: "2023", title: "Global expansion", desc: "Opened London + Dubai operations. Crossed $50M in client revenue generated." },
  { year: "2025", title: "240+ brands scaled", desc: "Now a senior pod of 18 strategists, designers, engineers and growth marketers." },
];

const usp = [
  { icon: Zap, t: "Speed without compromise", d: "Most projects ship in 3–5 weeks, not months." },
  { icon: Shield, t: "Senior-only team", d: "No juniors, no handoffs — the people you meet do the work." },
  { icon: Globe2, t: "Global perspective", d: "Teams across 3 timezones serving USA, UK & UAE." },
  { icon: Heart, t: "Founder-aligned", d: "We work like co-founders, not vendors." },
];

const About = () => {
  return (
    <div>
      <section className="py-20">
        <div className="container">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.3em] text-primary mb-4">About GradeLabs Studio</p>
            <h1 className="font-display text-5xl md:text-7xl font-bold leading-tight max-w-4xl">
              We're a senior team of <span className="text-gradient-primary">growth obsessives.</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl">
              GradeLab Studio exists to help ambitious founders win their category. We blend premium design, paid growth and engineering into one accountable system.
            </p>
          </Reveal>
        </div>
      </section>

      {/* VISION & MISSION */}
      <section className="py-16">
        <div className="container grid md:grid-cols-2 gap-6">
          <Reveal>
            <div className="glass rounded-3xl p-10 h-full hover-glow">
              <p className="text-xs uppercase tracking-[0.3em] text-primary mb-4">Vision</p>
              <h3 className="font-display text-3xl font-bold mb-4">Make great design profitable.</h3>
              <p className="text-muted-foreground leading-relaxed">
                Beautiful work shouldn't be a luxury — it should be the most efficient growth lever you have. We prove that with every engagement.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="glass rounded-3xl p-10 h-full hover-glow">
              <p className="text-xs uppercase tracking-[0.3em] text-primary mb-4">Mission</p>
              <h3 className="font-display text-3xl font-bold mb-4">Scale 1,000 founders to 8 figures.</h3>
              <p className="text-muted-foreground leading-relaxed">
                Every brand we touch should grow faster, look sharper, and convert harder than before they met us.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FOUNDER */}
      <section className="py-20">
        <div className="container">
          <Reveal>
            <div className="glass-strong rounded-3xl p-10 md:p-14 grid md:grid-cols-[280px_1fr] gap-10 items-center">
              <div className="relative mx-auto md:mx-0">
                <div className="absolute -inset-3 bg-gradient-primary opacity-30 blur-2xl rounded-full" />
                <div className="relative w-56 h-56 rounded-full bg-gradient-to-br from-neon-violet via-primary to-neon-cyan p-1">
                  <div className="w-full h-full rounded-full bg-card flex items-center justify-center font-display text-7xl font-bold text-gradient-primary">
                    A
                  </div>
                </div>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-primary mb-3">Founder</p>
                <h3 className="font-display text-3xl md:text-4xl font-bold mb-4">Alex Mercer</h3>
                <p className="text-muted-foreground leading-relaxed">
                  "I started GradeLabs Studio because most agencies were either great at design <em>or</em> growth — never both. We built a team that ships premium work and is held accountable to revenue. Six years in, that's still our edge."
                </p>
                <div className="mt-5 flex flex-wrap gap-3 text-xs">
                  <span className="glass px-3 py-1.5 rounded-full">Ex-Stripe</span>
                  <span className="glass px-3 py-1.5 rounded-full">Forbes 30u30</span>
                  <span className="glass px-3 py-1.5 rounded-full">Y Combinator alum</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="py-24">
        <div className="container">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-xs uppercase tracking-[0.3em] text-primary mb-3">The journey</p>
              <h2 className="font-display text-4xl md:text-5xl font-bold">From 2 people to 240+ brands</h2>
            </div>
          </Reveal>
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/40 to-transparent" />
            {timeline.map((t, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className={`relative flex md:items-center mb-12 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary glow-primary" />
                  <div className={`pl-12 md:pl-0 md:w-1/2 ${i % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                    <div className="glass rounded-2xl p-6 hover-glow inline-block w-full md:w-auto">
                      <p className="text-primary text-sm font-mono mb-1">{t.year}</p>
                      <h4 className="font-display text-xl font-bold mb-2">{t.title}</h4>
                      <p className="text-sm text-muted-foreground">{t.desc}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* USP */}
      <section className="py-24">
        <div className="container">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-14">
              <p className="text-xs uppercase tracking-[0.3em] text-primary mb-3">Why GradeLabs Studio</p>
              <h2 className="font-display text-4xl md:text-5xl font-bold">Built different. On purpose.</h2>
            </div>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {usp.map((u, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div className="glass rounded-2xl p-7 h-full hover-glow">
                  <u.icon className="h-7 w-7 text-primary mb-5" />
                  <h4 className="font-display font-bold text-lg mb-2">{u.t}</h4>
                  <p className="text-sm text-muted-foreground">{u.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST BADGES */}
      <section className="py-16">
        <div className="container">
          <Reveal>
            <div className="glass rounded-3xl p-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { i: Award, l: "Awwwards 2024" },
                { i: Shield, l: "ISO 27001 partners" },
                { i: Users, l: "240+ brands served" },
                { i: Globe2, l: "14 countries" },
              ].map((b, i) => (
                <div key={i} className="flex flex-col items-center gap-3">
                  <b.i className="h-8 w-8 text-primary" />
                  <p className="text-sm text-muted-foreground">{b.l}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container text-center">
          <Reveal>
            <h2 className="font-display text-4xl md:text-6xl font-bold leading-tight">Let's build <span className="text-gradient-primary">something legendary.</span></h2>
            <Link to="/contact" className="magnetic-btn mt-8 inline-flex items-center gap-2 px-7 py-4 rounded-2xl bg-gradient-primary text-primary-foreground font-semibold animate-pulse-glow">
              Start a Project <ArrowUpRight className="h-5 w-5" />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default About;

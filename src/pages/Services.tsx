import { Link } from "react-router-dom";
import { Globe, Megaphone, Layers, Sparkles, Check, X, ArrowUpRight, Zap, Target, TrendingUp, Code2 } from "lucide-react";
import Reveal from "@/components/Reveal";

const services = [
  {
    icon: Globe,
    title: "Website Development",
    desc: "Pixel-perfect, conversion-engineered websites built on modern stacks (Next.js, React, Webflow).",
    benefits: ["Lighthouse 95+", "Built for SEO", "CMS-ready", "Conversion-optimized"],
    color: "from-neon-mint to-neon-cyan",
  },
  {
    icon: Megaphone,
    title: "Performance Marketing",
    desc: "Meta & Google Ads systems engineered around real CAC, LTV and pipeline — not vanity metrics.",
    benefits: ["Creative testing engine", "Attribution clarity", "ROAS-first scaling", "Daily optimization"],
    color: "from-neon-violet to-pink-500",
  },
  {
    icon: Layers,
    title: "Funnel Building",
    desc: "Full-stack funnels: landing pages, email sequences, retargeting and CRM — wired end-to-end.",
    benefits: ["Landing pages that convert", "Email automation", "Lead scoring", "CRM integration"],
    color: "from-neon-cyan to-neon-mint",
  },
  {
    icon: Sparkles,
    title: "Branding & Identity",
    desc: "Premium brand systems that signal credibility instantly. Logos, type, voice, guidelines.",
    benefits: ["Strategic positioning", "Visual identity", "Brand guidelines", "Launch assets"],
    color: "from-neon-violet to-neon-cyan",
  },
];

const compare = [
  ["Strategy-first approach", true, false],
  ["Senior team only (no juniors)", true, false],
  ["30-day results guarantee", true, false],
  ["Transparent reporting", true, false],
  ["Dedicated growth pod", true, false],
  ["Cookie-cutter templates", false, true],
  ["6-month minimum lock-in", false, true],
];

const Services = () => {
  return (
    <div>
      {/* HERO */}
      <section className="py-20">
        <div className="container">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.3em] text-primary mb-4">Services</p>
            <h1 className="font-display text-5xl md:text-7xl font-bold leading-tight max-w-4xl">
              Everything you need to <span className="text-gradient-primary">scale globally.</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl">
              Four pillars. One outcome: measurable revenue growth. Pick what you need or run the full stack with us.
            </p>
          </Reveal>
        </div>
      </section>

      {/* SERVICE CARDS */}
      <section className="py-12">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-6">
            {services.map((s, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className="group relative glass rounded-3xl p-10 hover-glow h-full overflow-hidden">
                  <div className={`absolute -top-32 -right-32 w-72 h-72 bg-gradient-to-br ${s.color} opacity-10 blur-3xl rounded-full group-hover:opacity-25 transition-opacity duration-700`} />
                  <div className="relative">
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all">
                      <s.icon className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="font-display text-3xl font-bold mb-3">{s.title}</h3>
                    <p className="text-muted-foreground leading-relaxed mb-6">{s.desc}</p>
                    <ul className="space-y-2 mb-8">
                      {s.benefits.map((b, j) => (
                        <li key={j} className="flex items-center gap-2 text-sm">
                          <Check className="h-4 w-4 text-primary" /> {b}
                        </li>
                      ))}
                    </ul>
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl glass-strong text-sm font-semibold hover:text-primary transition group/btn"
                    >
                      Start a project
                      <ArrowUpRight className="h-4 w-4 group-hover/btn:rotate-45 transition-transform" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-24">
        <div className="container">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-xs uppercase tracking-[0.3em] text-primary mb-3">Our process</p>
              <h2 className="font-display text-4xl md:text-5xl font-bold">A proven 4-step engine</h2>
            </div>
          </Reveal>
          <div className="grid md:grid-cols-4 gap-5">
            {[
              { icon: Target, t: "Discover", d: "Deep audit of your business, audience & funnel." },
              { icon: Code2, t: "Design & Build", d: "Premium design + engineering, shipped fast." },
              { icon: Zap, t: "Launch", d: "Go-live with QA, tracking & paid traffic on day 1." },
              { icon: TrendingUp, t: "Scale", d: "Iterate weekly. Compound growth month over month." },
            ].map((p, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className="glass rounded-2xl p-7 h-full hover-glow">
                  <div className="text-xs font-mono text-primary mb-4">0{i + 1}</div>
                  <p.icon className="h-6 w-6 text-primary mb-4" />
                  <h4 className="font-display text-xl font-bold mb-2">{p.t}</h4>
                  <p className="text-sm text-muted-foreground">{p.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* COMPARISON */}
      <section className="py-24">
        <div className="container">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="text-xs uppercase tracking-[0.3em] text-primary mb-3">The difference</p>
              <h2 className="font-display text-4xl md:text-5xl font-bold">Why founders pick us</h2>
            </div>
          </Reveal>

          <Reveal>
            <div className="max-w-3xl mx-auto glass rounded-3xl overflow-hidden">
              <div className="grid grid-cols-3 px-6 py-5 border-b border-border/60 text-sm font-semibold">
                <span className="text-muted-foreground">Capability</span>
                <span className="text-center text-primary">GradeLabs Studio</span>
                <span className="text-center text-muted-foreground">Average agency</span>
              </div>
              {compare.map(([label, us, them], i) => (
                <div key={i} className="grid grid-cols-3 px-6 py-4 border-b border-border/30 last:border-0 items-center text-sm">
                  <span>{label as string}</span>
                  <span className="text-center">
                    {us ? <Check className="h-5 w-5 text-primary mx-auto" /> : <X className="h-5 w-5 text-muted-foreground/40 mx-auto" />}
                  </span>
                  <span className="text-center">
                    {them ? <Check className="h-5 w-5 text-muted-foreground mx-auto" /> : <X className="h-5 w-5 text-muted-foreground/40 mx-auto" />}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container">
          <Reveal>
            <div className="glass-strong rounded-3xl p-12 md:p-16 text-center relative overflow-hidden">
              <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-primary/15 rounded-full blur-[120px]" />
              <h2 className="relative font-display text-3xl md:text-5xl font-bold">Let's pick the right service for you.</h2>
              <Link to="/contact" className="relative magnetic-btn mt-8 inline-flex items-center gap-2 px-7 py-4 rounded-2xl bg-gradient-primary text-primary-foreground font-semibold animate-pulse-glow">
                Book Free Consultation <ArrowUpRight className="h-5 w-5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default Services;

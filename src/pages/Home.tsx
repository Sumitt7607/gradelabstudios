import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Sparkles, Globe, Rocket, Layers, Megaphone, Target, Zap, Star, ChevronRight } from "lucide-react";
import { useRef, useEffect, useState } from "react";
import Reveal from "@/components/Reveal";
import Counter from "@/components/Counter";

const services = [
  { icon: Globe, title: "Web Experiences", desc: "Conversion-engineered websites that load fast and sell faster." },
  { icon: Megaphone, title: "Performance Ads", desc: "Meta + Google scaling systems built around CAC & LTV." },
  { icon: Layers, title: "Funnel Engineering", desc: "End-to-end funnels: landing → nurture → close." },
  { icon: Sparkles, title: "Brand Identity", desc: "Premium brand systems that instantly signal trust." },
];

const stats = [
  { v: 240, s: "+", l: "Brands scaled" },
  { v: 87, s: "M+", l: "Revenue generated" },
  { v: 520, s: "+", l: "Projects shipped" },
  { v: 14, s: "", l: "Countries served" },
];

const testimonials = [
  { name: "Aisha Khan", role: "CMO, Lumera (UAE)", quote: "GradeLabs rebuilt our funnel and we 4×'d MQLs in 60 days. They operate like an in-house growth team." },
  { name: "James O'Connor", role: "Founder, Northwind (UK)", quote: "Cleanest design process I've ever experienced. Our new site converts 3.2× the old one." },
  { name: "Maya Patel", role: "CEO, Aetherwave (USA)", quote: "Strategy + execution at the highest level. We finally look like the category leader we are." },
  { name: "Diego Ramos", role: "Head of Growth, Volt", quote: "ROAS jumped from 1.8 to 5.4 in three months. Worth every dollar." },
];

const cases = [
  { brand: "Lumera Skincare", metric: "+312%", label: "Revenue (90 days)", tag: "DTC · UAE" },
  { brand: "Northwind SaaS", metric: "3.2×", label: "Signup conversion", tag: "B2B · UK" },
  { brand: "Aetherwave", metric: "$1.8M", label: "Pipeline / Q1", tag: "Tech · USA" },
];

const Home = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  const [tIndex, setTIndex] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTIndex((i) => (i + 1) % testimonials.length), 4500);
    return () => clearInterval(id);
  }, []);

  return (
    <div>
      {/* HERO */}
      <section ref={heroRef} className="relative min-h-[92vh] flex items-center pb-20">
        <motion.div style={{ y, opacity }} className="container relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-7 text-xs font-medium"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              Limited slots available · April 2026
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
              className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold leading-[1.02] tracking-tight"
            >
              We build <span className="text-gradient-primary">high-converting</span><br />
              digital experiences
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
            >
              Helping global brands scale with premium websites, performance ads & growth automation. Results in 30 days — guaranteed.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.8 }}
              className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link
                to="/contact"
                className="magnetic-btn group inline-flex items-center gap-2 px-7 py-4 rounded-2xl bg-gradient-primary text-primary-foreground font-semibold animate-pulse-glow"
              >
                Get Free Consultation
                <ArrowUpRight className="h-5 w-5 group-hover:rotate-45 transition-transform" />
              </Link>
              <Link
                to="/portfolio"
                className="magnetic-btn glass inline-flex items-center gap-2 px-7 py-4 rounded-2xl font-semibold hover:border-primary/40"
              >
                View Work
                <ChevronRight className="h-5 w-5" />
              </Link>
            </motion.div>

            {/* Trust strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 1 }}
              className="mt-16 flex items-center justify-center gap-2 text-xs text-muted-foreground"
            >
              <div className="flex">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-primary text-primary" />)}
              </div>
              <span>4.9/5 · trusted by 240+ founders worldwide</span>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* CLIENT MARQUEE */}
      <section className="py-12 border-y border-border/40 overflow-hidden">
        <div className="container mb-6">
          <p className="text-center text-xs uppercase tracking-[0.3em] text-muted-foreground">Trusted by ambitious teams worldwide</p>
        </div>
        <div className="relative overflow-hidden">
          <div className="flex marquee gap-16 whitespace-nowrap">
            {[..."NORTHWIND·LUMERA·AETHERWAVE·VOLT·OBSIDIAN·HELIX·KINETIC·VANTAGE·ECLIPSE·NORTHWIND·LUMERA·AETHERWAVE·VOLT·OBSIDIAN·HELIX·KINETIC·VANTAGE·ECLIPSE".split("·")].map((b, i) => (
              <span key={i} className="font-display text-2xl md:text-3xl font-bold text-muted-foreground/50 hover:text-primary transition-colors">{b}</span>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-24">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div className="glass rounded-2xl p-7 text-center hover-glow">
                  <div className="font-display text-4xl md:text-5xl font-bold text-gradient-primary">
                    <Counter value={s.v} suffix={s.s} />
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{s.l}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-24">
        <div className="container">
          <Reveal>
            <div className="max-w-3xl mb-14">
              <p className="text-xs uppercase tracking-[0.3em] text-primary mb-3">What we do</p>
              <h2 className="font-display text-4xl md:text-6xl font-bold leading-tight">
                A full growth stack, <span className="text-gradient-primary">engineered for scale.</span>
              </h2>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-5">
            {services.map((s, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className="group relative glass rounded-3xl p-8 md:p-10 overflow-hidden hover-glow h-full">
                  <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  <div className="relative">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <s.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-display text-2xl font-bold mb-3">{s.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{s.desc}</p>
                    <div className="mt-6 inline-flex items-center gap-1 text-sm text-primary font-medium opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0">
                      Learn more <ChevronRight className="h-4 w-4" />
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-10 text-center">
              <Link to="/services" className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all">
                Explore all services <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CASE STUDIES */}
      <section className="py-24">
        <div className="container">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-primary mb-3">Selected work</p>
                <h2 className="font-display text-4xl md:text-6xl font-bold leading-tight">Results, <span className="text-gradient-violet">not promises.</span></h2>
              </div>
              <Link to="/portfolio" className="text-sm text-muted-foreground hover:text-primary transition">View all case studies →</Link>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-5">
            {cases.map((c, i) => (
              <Reveal key={i} delay={i * 0.12}>
                <div className="group glass rounded-3xl p-8 hover-glow h-full">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">{c.tag}</p>
                  <div className="mt-6 mb-6">
                    <div className="font-display text-6xl font-bold text-gradient-primary">{c.metric}</div>
                    <p className="text-sm text-muted-foreground mt-1">{c.label}</p>
                  </div>
                  <div className="border-t border-border/60 pt-5 flex items-center justify-between">
                    <span className="font-semibold">{c.brand}</span>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:rotate-45 transition-all" />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24">
        <div className="container">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.3em] text-primary mb-3 text-center">Loved worldwide</p>
            <h2 className="font-display text-4xl md:text-6xl font-bold text-center mb-14">What founders say</h2>
          </Reveal>
          <Reveal>
            <div className="max-w-4xl mx-auto glass rounded-3xl p-10 md:p-14 relative overflow-hidden">
              <div className="absolute -top-24 -left-24 w-72 h-72 bg-primary/15 blur-[100px] rounded-full" />
              <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-accent/15 blur-[100px] rounded-full" />
              <div className="relative">
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-primary text-primary" />)}
                </div>
                <motion.div
                  key={tIndex}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <p className="font-display text-2xl md:text-3xl leading-snug font-medium">
                    "{testimonials[tIndex].quote}"
                  </p>
                  <div className="mt-6">
                    <p className="font-semibold">{testimonials[tIndex].name}</p>
                    <p className="text-sm text-muted-foreground">{testimonials[tIndex].role}</p>
                  </div>
                </motion.div>
                <div className="mt-8 flex gap-2">
                  {testimonials.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setTIndex(i)}
                      className={`h-1.5 rounded-full transition-all ${i === tIndex ? "w-8 bg-primary" : "w-2 bg-muted"}`}
                      aria-label={`Testimonial ${i + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="container">
          <Reveal>
            <div className="glass-strong rounded-3xl p-12 md:p-20 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-violet opacity-10" />
              <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/15 rounded-full blur-[140px]" />
              <div className="relative">
                <Rocket className="h-12 w-12 text-primary mx-auto mb-6 animate-float" />
                <h2 className="font-display text-4xl md:text-6xl font-bold leading-tight">
                  Get measurable results <br className="hidden md:block" />
                  <span className="text-gradient-primary">in 30 days.</span>
                </h2>
                <p className="mt-5 text-lg text-muted-foreground max-w-xl mx-auto">
                  Free 30-min strategy call. We'll audit your funnel and map your next $1M.
                </p>
                <Link
                  to="/contact"
                  className="magnetic-btn mt-8 inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-primary text-primary-foreground font-semibold animate-pulse-glow"
                >
                  Book Strategy Call <ArrowUpRight className="h-5 w-5" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default Home;

import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import Reveal from "@/components/Reveal";

type Cat = "all" | "websites" | "ads" | "branding";

const projects: { title: string; cat: Exclude<Cat, "all">; desc: string; metric: string; metricLabel: string; gradient: string }[] = [
  { title: "Lumera Skincare", cat: "websites", desc: "DTC rebrand + Shopify rebuild for a fast-growing skincare house in UAE.", metric: "+312%", metricLabel: "Revenue 90d", gradient: "from-pink-500 via-rose-500 to-orange-400" },
  { title: "Northwind SaaS", cat: "websites", desc: "Marketing site + funnel for a B2B SaaS targeting mid-market.", metric: "3.2×", metricLabel: "Signup CR", gradient: "from-neon-cyan via-primary to-neon-violet" },
  { title: "Volt Energy", cat: "ads", desc: "Meta + Google scaling for a clean energy brand. ROAS-led.", metric: "5.4×", metricLabel: "ROAS", gradient: "from-yellow-400 via-orange-500 to-red-500" },
  { title: "Aetherwave", cat: "branding", desc: "Full identity system + launch assets for a deep-tech startup.", metric: "$1.8M", metricLabel: "Pipeline Q1", gradient: "from-indigo-500 via-violet-500 to-fuchsia-500" },
  { title: "Obsidian Coffee", cat: "websites", desc: "Headless commerce experience for a luxury coffee marque.", metric: "+148%", metricLabel: "AOV", gradient: "from-amber-700 via-stone-700 to-zinc-900" },
  { title: "Helix Health", cat: "ads", desc: "Patient acquisition funnel — reduced CAC by 62% in 8 weeks.", metric: "-62%", metricLabel: "CAC", gradient: "from-emerald-400 via-teal-500 to-cyan-600" },
  { title: "Kinetic Studios", cat: "branding", desc: "Identity + motion language for a motion-design studio.", metric: "Awwwards", metricLabel: "Honoree '24", gradient: "from-violet-600 via-purple-600 to-pink-600" },
  { title: "Vantage Capital", cat: "websites", desc: "Editorial-grade site for a private equity firm.", metric: "98", metricLabel: "Lighthouse", gradient: "from-slate-700 via-slate-800 to-slate-900" },
];

const filters: { id: Cat; label: string }[] = [
  { id: "all", label: "All work" },
  { id: "websites", label: "Websites" },
  { id: "ads", label: "Ads" },
  { id: "branding", label: "Branding" },
];

const Portfolio = () => {
  const [cat, setCat] = useState<Cat>("all");
  const filtered = cat === "all" ? projects : projects.filter((p) => p.cat === cat);

  return (
    <div>
      <section className="py-20">
        <div className="container">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.3em] text-primary mb-4">Portfolio</p>
            <h1 className="font-display text-5xl md:text-7xl font-bold leading-tight max-w-4xl">
              Selected work that <span className="text-gradient-primary">moves numbers.</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl">
              Real outcomes from real clients across DTC, SaaS, healthtech and finance.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-10 flex flex-wrap gap-2">
              {filters.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setCat(f.id)}
                  className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                    cat === f.id
                      ? "bg-gradient-primary text-primary-foreground glow-primary"
                      : "glass text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* GRID */}
      <section className="py-12">
        <div className="container">
          <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <AnimatePresence mode="popLayout">
              {filtered.map((p, i) => (
                <motion.div
                  key={p.title}
                  layout
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className="group relative rounded-3xl overflow-hidden glass hover-glow cursor-pointer"
                >
                  {/* Visual */}
                  <div className={`relative aspect-[4/3] bg-gradient-to-br ${p.gradient} overflow-hidden`}>
                    <div className="absolute inset-0 bg-black/20" />
                    <div className="absolute inset-0 grid-bg opacity-30" />
                    <motion.div
                      className="absolute inset-0 flex items-center justify-center"
                      whileHover={{ scale: 1.08 }}
                      transition={{ duration: 0.6 }}
                    >
                      <span className="font-display text-5xl font-bold text-white/90 drop-shadow-2xl text-center px-6">
                        {p.title}
                      </span>
                    </motion.div>
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-background/70 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                      <div>
                        <p className="text-sm text-muted-foreground mb-2">{p.desc}</p>
                        <div className="inline-flex items-center gap-2 text-primary font-semibold">
                          View case study <ArrowUpRight className="h-4 w-4" />
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Metric bar */}
                  <div className="p-6 flex items-center justify-between">
                    <div>
                      <p className="font-display font-bold text-lg">{p.title}</p>
                      <p className="text-xs uppercase tracking-wider text-muted-foreground capitalize">{p.cat}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-display font-bold text-2xl text-gradient-primary">{p.metric}</p>
                      <p className="text-xs text-muted-foreground">{p.metricLabel}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* VIDEO PREVIEW */}
      <section className="py-24">
        <div className="container">
          <Reveal>
            <div className="relative aspect-[16/9] rounded-3xl overflow-hidden glass group cursor-pointer">
              <div className="absolute inset-0 bg-gradient-to-br from-neon-violet via-primary to-neon-cyan opacity-30" />
              <div className="absolute inset-0 grid-bg opacity-40" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  <div className="absolute inset-0 bg-primary/40 blur-3xl group-hover:bg-primary/70 transition-all rounded-full" />
                  <div className="relative w-24 h-24 rounded-full bg-gradient-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Play className="h-10 w-10 text-primary-foreground ml-1.5" fill="currentColor" />
                  </div>
                </div>
              </div>
              <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Showreel · 2025</p>
                  <h3 className="font-display text-3xl md:text-4xl font-bold">A year of premium work</h3>
                </div>
                <span className="hidden md:inline glass px-4 py-2 rounded-full text-xs">02:34</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container text-center">
          <Reveal>
            <h2 className="font-display text-4xl md:text-6xl font-bold">Your brand could be next.</h2>
            <p className="mt-5 text-muted-foreground">Limited slots available — only 3 new clients per month.</p>
            <Link to="/contact" className="magnetic-btn mt-8 inline-flex items-center gap-2 px-7 py-4 rounded-2xl bg-gradient-primary text-primary-foreground font-semibold animate-pulse-glow">
              Apply to work with us <ArrowUpRight className="h-5 w-5" />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;

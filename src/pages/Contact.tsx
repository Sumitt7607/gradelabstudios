import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Calendar, Mail, MapPin, MessageCircle, Phone, Twitter, Instagram, Linkedin, Check } from "lucide-react";
import Reveal from "@/components/Reveal";
import { toast } from "sonner";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", business: "", budget: "$10k–$25k", message: "" });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setSubmitted(true);
    toast.success("We'll be in touch within 24 hours.");
  };

  return (
    <div>
      <section className="py-20">
        <div className="container">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.3em] text-primary mb-4">Contact</p>
            <h1 className="font-display text-5xl md:text-7xl font-bold leading-tight max-w-4xl">
              Let's build your <span className="text-gradient-primary">next chapter.</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl">
              Tell us about your project. We respond within 24 hours and book a free 30-minute strategy call.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-12">
        <div className="container grid lg:grid-cols-[1.2fr_1fr] gap-6">
          {/* FORM */}
          <Reveal>
            <div className="glass rounded-3xl p-8 md:p-10">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="mx-auto w-16 h-16 rounded-full bg-primary/15 flex items-center justify-center mb-6 glow-primary">
                    <Check className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-display text-3xl font-bold mb-2">Message received.</h3>
                  <p className="text-muted-foreground">We'll be in touch within 24 hours, {form.name.split(" ")[0]}.</p>
                </motion.div>
              ) : (
                <form onSubmit={onSubmit} className="space-y-5">
                  <h3 className="font-display text-2xl font-bold mb-6">Project enquiry</h3>

                  <div className="grid md:grid-cols-2 gap-4">
                    <Field label="Name *">
                      <input
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="input"
                        placeholder="Jane Doe"
                      />
                    </Field>
                    <Field label="Email *">
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="input"
                        placeholder="jane@company.com"
                      />
                    </Field>
                  </div>

                  <Field label="Business type">
                    <input
                      value={form.business}
                      onChange={(e) => setForm({ ...form, business: e.target.value })}
                      className="input"
                      placeholder="DTC brand · SaaS · Agency · Other"
                    />
                  </Field>

                  <Field label="Project budget">
                    <select
                      value={form.budget}
                      onChange={(e) => setForm({ ...form, budget: e.target.value })}
                      className="input"
                    >
                      {["< $10k", "$10k–$25k", "$25k–$50k", "$50k–$100k", "$100k+"].map((b) => (
                        <option key={b} value={b}>{b}</option>
                      ))}
                    </select>
                  </Field>

                  <Field label="Tell us about your project *">
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="input resize-none"
                      placeholder="Goals, timeline, current challenges..."
                    />
                  </Field>

                  <button
                    type="submit"
                    className="magnetic-btn w-full inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-gradient-primary text-primary-foreground font-semibold animate-pulse-glow"
                  >
                    Book a Strategy Call <ArrowUpRight className="h-5 w-5" />
                  </button>

                  <p className="text-xs text-center text-muted-foreground">
                    By submitting, you agree to our terms. We never share your data.
                  </p>
                </form>
              )}
            </div>
          </Reveal>

          {/* SIDE */}
          <div className="space-y-5">
            <Reveal delay={0.1}>
              <div className="glass rounded-3xl p-8 hover-glow">
                <Calendar className="h-7 w-7 text-primary mb-4" />
                <h4 className="font-display text-xl font-bold mb-2">Prefer to book directly?</h4>
                <p className="text-sm text-muted-foreground mb-5">Pick a time that works for you. 30 minutes, zero pressure.</p>
                <a href="#" className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all">
                  Open Calendar <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="glass rounded-3xl p-8 space-y-4 hover-glow">
                <h4 className="font-display text-xl font-bold mb-2">Reach us directly</h4>
                <ContactRow Icon={Mail} label="hello@gradelabs.studio" />
                <ContactRow Icon={Phone} label="+1 (415) 000-0000" />
                <ContactRow Icon={MapPin} label="San Francisco · London · Dubai" />
                <a href="https://wa.me/10000000000" className="flex items-center gap-3 mt-4 px-4 py-3 rounded-xl bg-primary/10 border border-primary/30 text-primary font-medium hover:bg-primary/20 transition">
                  <MessageCircle className="h-5 w-5" /> Chat on WhatsApp
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="glass rounded-3xl p-8 hover-glow">
                <h4 className="font-display text-xl font-bold mb-4">Follow us</h4>
                <div className="flex gap-3">
                  {[Twitter, Instagram, Linkedin].map((Icon, i) => (
                    <a key={i} href="#" className="glass-strong w-12 h-12 rounded-xl flex items-center justify-center hover:text-primary hover:scale-110 transition-all">
                      <Icon className="h-5 w-5" />
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* MAP */}
      <section className="py-20">
        <div className="container">
          <Reveal>
            <div className="relative h-72 md:h-96 rounded-3xl overflow-hidden glass">
              <div className="absolute inset-0 bg-gradient-to-br from-neon-violet/20 via-background to-primary/20" />
              <div className="absolute inset-0 grid-bg opacity-50" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-10 w-10 text-primary mx-auto mb-4 animate-float" />
                  <h3 className="font-display text-2xl font-bold">Three studios. One mission.</h3>
                  <p className="text-muted-foreground mt-2">San Francisco · London · Dubai</p>
                </div>
              </div>
              {/* Glowing dots */}
              {[
                { l: "20%", t: "55%" },
                { l: "48%", t: "38%" },
                { l: "62%", t: "52%" },
              ].map((p, i) => (
                <div key={i} className="absolute" style={{ left: p.l, top: p.t }}>
                  <span className="absolute inset-0 -m-2 rounded-full bg-primary/40 blur-md animate-ping" />
                  <span className="block w-2 h-2 rounded-full bg-primary glow-primary" />
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* CLOSING */}
      <section className="py-20">
        <div className="container text-center">
          <Reveal>
            <h2 className="font-display text-4xl md:text-6xl font-bold leading-tight max-w-4xl mx-auto">
              Great brands aren't built by waiting. <br className="hidden md:block" />
              <span className="text-gradient-primary">Let's start today.</span>
            </h2>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <label className="block">
    <span className="block text-xs font-medium uppercase tracking-wider text-muted-foreground mb-2">{label}</span>
    {children}
  </label>
);

const ContactRow = ({ Icon, label }: { Icon: any; label: string }) => (
  <div className="flex items-center gap-3 text-sm">
    <Icon className="h-4 w-4 text-primary" />
    <span>{label}</span>
  </div>
);

export default Contact;

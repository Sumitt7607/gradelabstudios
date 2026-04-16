import { Link } from "react-router-dom";
import { Sparkles, Twitter, Instagram, Linkedin, Github, ArrowUpRight } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative mt-32 border-t border-border/60">
      <div className="container py-16">
        <div className="glass rounded-3xl p-10 md:p-14 mb-12 relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-72 h-72 bg-primary/30 rounded-full blur-[100px]" />
          <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-accent/30 rounded-full blur-[100px]" />
          <div className="relative grid md:grid-cols-2 gap-8 items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-primary mb-3">Limited slots — April</p>
              <h3 className="font-display text-3xl md:text-5xl font-bold leading-tight">
                Ready to scale to <span className="text-gradient-primary">7-figures?</span>
              </h3>
            </div>
            <div className="flex md:justify-end">
              <Link
                to="/contact"
                className="magnetic-btn group inline-flex items-center gap-3 px-7 py-4 rounded-2xl bg-gradient-primary text-primary-foreground font-semibold animate-pulse-glow"
              >
                Get Free Consultation
                <ArrowUpRight className="h-5 w-5 group-hover:rotate-45 transition-transform" />
              </Link>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <Sparkles className="h-6 w-6 text-primary" />
              <span className="font-display font-bold text-xl">GradeLabs<span className="text-gradient-primary">studio</span></span>
            </Link>
            <p className="text-muted-foreground max-w-md leading-relaxed">
              A premium digital agency engineering high-converting experiences for ambitious brands across the USA, UK & UAE.
            </p>
            <div className="flex gap-3 mt-6">
              {[Twitter, Instagram, Linkedin, Github].map((Icon, i) => (
                <a key={i} href="#" className="glass w-10 h-10 rounded-xl flex items-center justify-center hover:text-primary hover:scale-110 transition-all">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4 text-sm uppercase tracking-wider">Studio</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link to="/about" className="hover:text-primary transition">About</Link></li>
              <li><Link to="/services" className="hover:text-primary transition">Services</Link></li>
              <li><Link to="/portfolio" className="hover:text-primary transition">Portfolio</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4 text-sm uppercase tracking-wider">Reach us</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>hello@gradelabs.studio</li>
              <li>+1 (415) 000-0000</li>
              <li>San Francisco · London · Dubai</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border/60 flex flex-col md:flex-row gap-3 items-center justify-between text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} GradeLabs Studio. All rights reserved.</p>
          <p>Crafted with obsession in the dark mode.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

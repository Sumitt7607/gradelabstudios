import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

const FloatingCTA = () => {
  return (
    <motion.a
      href="https://wa.me/10000000000"
      target="_blank"
      rel="noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, type: "spring", stiffness: 200 }}
      className="fixed bottom-6 right-6 z-40 group"
      aria-label="Chat on WhatsApp"
    >
      <span className="absolute inset-0 rounded-full bg-primary/40 blur-xl group-hover:bg-primary/70 transition-all animate-pulse" />
      <span className="relative flex items-center gap-2 bg-gradient-primary text-primary-foreground rounded-full pl-4 pr-5 py-3.5 shadow-2xl font-semibold text-sm">
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">Let's talk</span>
      </span>
    </motion.a>
  );
};

export default FloatingCTA;

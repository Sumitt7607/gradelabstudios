import { useCallback, useMemo } from "react";
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";
import type { Engine } from "tsparticles-engine";

const ParticlesBackground = () => {
  const init = useCallback(async (engine: Engine) => {
    await loadSlim(engine);
  }, []);

  const options = useMemo(
    () => ({
      fullScreen: { enable: false },
      background: { color: { value: "transparent" } },
      fpsLimit: 60,
      detectRetina: true,
      interactivity: {
        events: {
          onHover: { enable: true, mode: "grab" },
          resize: true,
        },
        modes: {
          grab: { distance: 160, links: { opacity: 0.4 } },
        },
      },
      particles: {
        color: { value: ["#22e8a3", "#a855f7", "#22d3ee"] },
        links: {
          color: "#a855f7",
          distance: 140,
          enable: true,
          opacity: 0.18,
          width: 1,
        },
        move: {
          enable: true,
          speed: 0.7,
          direction: "none" as const,
          outModes: { default: "out" as const },
          random: true,
        },
        number: { density: { enable: true, area: 900 }, value: 60 },
        opacity: { value: { min: 0.2, max: 0.7 } },
        shape: { type: "circle" },
        size: { value: { min: 1, max: 2.4 } },
      },
    }),
    []
  );

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none">
      {/* Gradient base */}
      <div className="absolute inset-0 bg-gradient-hero" />
      {/* Animated blobs */}
      <div className="absolute top-1/4 -left-32 w-[500px] h-[500px] rounded-full bg-neon-violet/20 blur-[120px] animate-blob" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full bg-neon-mint/15 blur-[140px] animate-blob" style={{ animationDelay: "4s" }} />
      <div className="absolute top-1/2 left-1/3 w-[400px] h-[400px] rounded-full bg-neon-cyan/10 blur-[120px] animate-blob" style={{ animationDelay: "8s" }} />
      {/* Grid overlay */}
      <div className="absolute inset-0 grid-bg opacity-60" />
      {/* Particles */}
      <div className="absolute inset-0 pointer-events-auto">
        <Particles id="tsparticles" init={init} options={options as any} className="absolute inset-0" />
      </div>
      {/* Vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/80" />
    </div>
  );
};

export default ParticlesBackground;

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { useT } from "../../hooks/useT";

const SMOOTHING = 0.08; // le décor rattrape le défilement en douceur

const scrollProgress = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  return max > 0 ? scrollY / max : 0;
};

// Décor en particules, fixe derrière toute la page. Sans WebGL, seul le dégradé reste.
export default function Scene() {
  const reduced = usePrefersReducedMotion();
  const t = useT();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};

    import("./createScene").then(async ({ createScene, smoothstep }) => {
      if (disposed) return;
      let scene: ReturnType<typeof createScene>;
      try {
        scene = createScene(canvasRef.current!, pinRef.current!);
      } catch {
        return;
      }
      cleanup = () => scene.dispose();
      await scene.ready;
      if (disposed) return;
      // le dégradé bleu s'estompe en quittant l'accueil
      const fadeGlow = (p: number) => (glowRef.current!.style.opacity = String(1 - smoothstep(0, 0.35, p) * 0.85));

      if (reduced) {
        // mouvements réduits : une image par défilement, sans animation
        const draw = () => {
          const p = scrollProgress();
          fadeGlow(p);
          scene.update(p, 0);
        };
        draw();
        addEventListener("scroll", draw, { passive: true });
        addEventListener("resize", draw);
        cleanup = () => {
          removeEventListener("scroll", draw);
          removeEventListener("resize", draw);
          scene.dispose();
        };
        return;
      }

      let progress = scrollProgress();
      let frame = 0;
      const loop = (now: number) => {
        frame = requestAnimationFrame(loop);
        progress += (scrollProgress() - progress) * SMOOTHING;
        fadeGlow(progress);
        scene.update(progress, now / 1000);
      };
      frame = requestAnimationFrame(loop);
      cleanup = () => {
        cancelAnimationFrame(frame);
        scene.dispose();
      };
    });

    return () => {
      disposed = true;
      cleanup();
    };
  }, [reduced]);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10">
      <div ref={glowRef} aria-hidden className="scene-glow" />
      <canvas ref={canvasRef} aria-hidden className="absolute inset-0 size-full" />
      <div ref={pinRef} className="location-pin">
        <span className="pin-line" />
        <i />
        <p>
          <b>{t.scene.pinTitle}</b>
          <small>{t.scene.pinPlace}</small>
        </p>
      </div>
    </div>
  );
}

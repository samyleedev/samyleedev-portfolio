import { useEffect, useRef } from "react";

const HOVER = "a, button, input, textarea"; // au survol, le point rapetisse

// Petit point lumineux qui suit la souris, en plus du curseur habituel (masqué sur écran tactile).
export default function CursorDot() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = ref.current!;
    const move = (e: MouseEvent) => {
      const over = e.target instanceof Element && e.target.closest(HOVER);
      dot.style.opacity = "1";
      dot.style.transform = `translate(${e.clientX}px, ${e.clientY}px) scale(${over ? 0.4 : 1})`;
    };
    const leave = () => (dot.style.opacity = "0");
    addEventListener("mousemove", move);
    document.documentElement.addEventListener("mouseleave", leave);
    return () => {
      removeEventListener("mousemove", move);
      document.documentElement.removeEventListener("mouseleave", leave);
    };
  }, []);

  return <div ref={ref} aria-hidden className="cursor-dot" />;
}

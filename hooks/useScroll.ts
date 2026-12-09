import { useEffect, useEffectEvent } from "react";

// Appelle onScroll(scrollY) au plus une fois par image, et une fois au montage.
export function useScroll(onScroll: (y: number) => void) {
  const handleScroll = useEffectEvent(onScroll);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      handleScroll(window.scrollY);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);
}

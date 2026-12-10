import { type RefObject, useEffect, useState } from "react";

// Passe à true dès que l'élément arrive à moins de `rootMargin` de l'écran, puis ne revient plus à false.
export function useNearViewport(ref: RefObject<Element | null>, rootMargin = "600px") {
  const [near, setNear] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        observer.disconnect();
      },
      { rootMargin },
    );
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, [ref, rootMargin]);

  return near;
}

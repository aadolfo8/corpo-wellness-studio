import { useEffect, useState } from "react";
import { prefersReducedMotion } from "@/lib/smooth-scroll";
import { ROTATE_MS, type Focus } from "@/lib/pausa-content";

/** La portada alterna sola entre fisioterapia y Pilates hasta que la persona elige uno. */
export const useHeroFocus = () => {
  const [focus, setFocus] = useState<Focus>("fisio");
  const [autoplay, setAutoplay] = useState(true);

  useEffect(() => {
    if (prefersReducedMotion()) setAutoplay(false);
  }, []);

  useEffect(() => {
    if (!autoplay) return;
    const timer = window.setTimeout(() => setFocus((current) => (current === "fisio" ? "pilates" : "fisio")), ROTATE_MS);
    return () => window.clearTimeout(timer);
  }, [focus, autoplay]);

  const choose = (next: Focus) => {
    setFocus(next);
    setAutoplay(false);
  };

  return { focus, autoplay, choose };
};

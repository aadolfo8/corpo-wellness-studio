import { type RefObject, useEffect } from "react";

/**
 * Convierte el scroll vertical en un desplazamiento horizontal: la vista se queda fija y su tira de
 * paneles avanza. Alarga la sección lo justo para ese recorrido. En móvil no hace nada: la tira se desliza con el dedo.
 */
export const usePinnedTrack = (
  section: RefObject<HTMLElement>,
  track: RefObject<HTMLElement>,
  bar: RefObject<HTMLElement>,
) => {
  useEffect(() => {
    const sectionEl = section.current;
    const trackEl = track.current;
    const barEl = bar.current;
    if (!sectionEl || !trackEl) return;

    const desktop = window.matchMedia("(min-width: 861px)");
    let travel = 0;
    let frame = 0;

    const clear = () => {
      sectionEl.style.height = "";
      trackEl.style.transform = "";
      if (barEl) barEl.style.transform = "";
      sectionEl.style.removeProperty("--p");
    };

    const update = () => {
      frame = 0;
      if (!desktop.matches) return;
      const scrollable = sectionEl.offsetHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(1, Math.max(0, -sectionEl.getBoundingClientRect().top / scrollable)) : 0;
      trackEl.style.transform = `translate3d(${-progress * travel}px, 0, 0)`;
      if (barEl) barEl.style.transform = `scaleX(${progress})`;
      sectionEl.style.setProperty("--p", String(progress));
    };

    const measure = () => {
      if (!desktop.matches) {
        clear();
        return;
      }
      travel = Math.max(0, trackEl.scrollWidth - window.innerWidth);
      sectionEl.style.height = `${window.innerHeight + travel}px`;
      update();
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    desktop.addEventListener("change", measure);
    const observer = "ResizeObserver" in window ? new ResizeObserver(measure) : null;
    observer?.observe(trackEl);
    // Las fotos cargan después: al terminar de cargar cambia el ancho real de la tira.
    window.addEventListener("load", measure);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      window.removeEventListener("load", measure);
      desktop.removeEventListener("change", measure);
      observer?.disconnect();
      clear();
    };
  }, [section, track, bar]);
};

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CorpoMedia } from "@/components/corpo/CorpoMedia";
import type { MediaSlot } from "@/lib/instagram-media";
import type { Act } from "@/lib/pausa-content";
import { ServiceLead } from "./PausaFrame";
import "./foco.css";

type GalleryProps = {
  act: Act;
  automatic?: boolean;
  photos?: Partial<Record<MediaSlot, string>>;
};

export default function FocoGallery({ act, automatic = false, photos }: GalleryProps) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const gallery = useRef<HTMLElement>(null);
  const count = act.chapters.length;
  const chapter = act.chapters[index];
  const move = (step: number) => setIndex(i => (i + step + count) % count);
  const delay = act.id === "fisio" && !chapter.slot.startsWith("ecografia") ? 4000 : 5000;

  useEffect(() => {
    const element = gallery.current;
    if (!automatic || !element) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    const update = () => setVisible(inView && !document.hidden && !motion.matches);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= .5;
      update();
    }, { threshold: .5 });
    observer.observe(element);
    document.addEventListener("visibilitychange", update);
    motion.addEventListener("change", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
      motion.removeEventListener("change", update);
    };
  }, [automatic]);

  return (
    <section className={automatic ? "foco-service" : "foco-service foco-manual"} id={act.anchor} aria-labelledby={`${act.id}-title`}>
      <div className="foco-intro">
        {!automatic && <a href="#inicio"><ArrowLeft size={17} aria-hidden /> Portada</a>}
        <h2 id={`${act.id}-title`}><em>{act.title}</em></h2>
        {automatic ? (
          <p>{act.id === "fisio" ? "Valoramos tu lesión con ecografía y adaptamos el tratamiento a tu evolución." : act.lead}</p>
        ) : <ServiceLead text={act.lead} />}
        <a className={`pausa-button${automatic && act.id === "fisio" ? " pausa-button--dark" : ""}`} href={act.ctaUrl} target="_blank" rel="noopener noreferrer">{act.cta}</a>
      </div>
      <figure ref={gallery}>
        {automatic ? act.chapters.map(({ slot }, i) => {
          const src = photos?.[slot];
          const className = i === index ? "is-current" : "";
          return src ? (
            <img key={slot} className={className} src={src} alt="" loading="lazy" decoding="async" />
          ) : <CorpoMedia key={slot} className={className} slot={slot} alt="" />;
        }) : <CorpoMedia key={chapter.slot} slot={chapter.slot} alt="" />}
        <figcaption aria-live={visible ? "off" : "polite"} aria-atomic="true">
          <div key={chapter.slot}>
            <h3>{chapter.title}</h3>
            {chapter.text && <p>{chapter.text}</p>}
          </div>
        </figcaption>
        <div className="foco-controls">
          <button aria-label="Anterior" onClick={() => move(-1)}><ArrowLeft /></button>
          <span className="foco-counter">
            0{index + 1} / 0{count}
            {visible && (
              <span className="foco-progress" aria-hidden="true">
                <span key={chapter.slot} style={{ animationDuration: `${delay}ms` }} onAnimationEnd={() => move(1)} />
              </span>
            )}
          </span>
          <button aria-label="Siguiente" onClick={() => move(1)}><ArrowRight /></button>
        </div>
      </figure>
    </section>
  );
}

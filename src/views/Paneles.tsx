import { useRef, type CSSProperties, type ReactNode } from "react";
import { CorpoMedia } from "@/components/corpo/CorpoMedia";
import { usePinnedTrack } from "@/hooks/use-pinned-track";
import { acts, type Chapter } from "@/lib/pausa-content";
import { PausaFrame } from "./PausaFrame";
import "./paneles.css";

const [fisio, pilates] = acts;
const [eco, ecoInvasiva, ...tratamientos] = fisio.chapters;

/** Una vista fija cuyos paneles avanzan en horizontal mientras se baja por la página. */
const Strip = ({ id, label, labelledBy, className, children }: {
  id?: string;
  label?: string;
  labelledBy?: string;
  className: string;
  children: ReactNode;
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  usePinnedTrack(sectionRef, trackRef, barRef);

  return (
    <section
      ref={sectionRef}
      id={id}
      data-scroll-align="start"
      className={`paneles-view ${className}`}
      aria-label={label}
      aria-labelledby={labelledBy}
    >
      <div className="paneles-sticky">
        <div ref={trackRef} className="paneles-track">{children}</div>
        <span className="paneles-bar" aria-hidden="true"><span ref={barRef} /></span>
      </div>
    </section>
  );
};

/** Un panel alto: foto en píldora o arco y su texto debajo. */
const Panel = ({ chapter, index }: { chapter: Chapter; index: number }) => (
  <figure className="paneles-panel paneles-reveal" style={{ "--i": index } as CSSProperties}>
    <div className="paneles-frame"><CorpoMedia slot={chapter.slot} alt="" /></div>
    <figcaption>
      <h3>{chapter.title}</h3>
      {chapter.text && <p>{chapter.text}</p>}
    </figcaption>
  </figure>
);

/**
 * Propuesta «Paneles»: cada vista se queda fija y el scroll desliza una tira de paneles de fotos altas,
 * de modo que nunca hay un hueco en pantalla. Los colores y las fuentes son los de Pausa.
 */
const Paneles = () => (
  <PausaFrame path="/paneles" className="paneles-page" revealSelector=".paneles-reveal">
    {/* Fisioterapia, vista 1: texto y las dos ecografías */}
    <Strip id={fisio.anchor} labelledBy="paneles-fisio" className="paneles-view--eco">
      <div className="paneles-text paneles-reveal">
        <h2 id="paneles-fisio">{fisio.title}</h2>
        <p>{fisio.lead}</p>
      </div>
      <Panel chapter={eco} index={1} />
      <Panel chapter={ecoInvasiva} index={2} />
    </Strip>

    {/* Fisioterapia, vista 2: el resto de tratamientos y la cita */}
    <Strip label="Tratamientos de fisioterapia" className="paneles-view--rest">
      {tratamientos.map((chapter, i) => <Panel key={chapter.slot} chapter={chapter} index={i} />)}
      <div className="paneles-end paneles-reveal">
        <a className="pausa-button pausa-button--dark" href={fisio.ctaUrl} target="_blank" rel="noopener noreferrer">{fisio.cta}</a>
      </div>
    </Strip>

    {/* Pilates: una sola vista */}
    <Strip id={pilates.anchor} labelledBy="paneles-pilates" className="paneles-view--pilates">
      <div className="paneles-text paneles-reveal">
        <h2 id="paneles-pilates">{pilates.title}</h2>
        <p>{pilates.lead}</p>
        <a className="pausa-button" href={pilates.ctaUrl} target="_blank" rel="noopener noreferrer">{pilates.cta}</a>
      </div>
      {pilates.chapters.map((chapter, i) => <Panel key={chapter.slot} chapter={chapter} index={i + 1} />)}
    </Strip>
  </PausaFrame>
);

export default Paneles;

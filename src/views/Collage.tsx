import type { CSSProperties } from "react";
import { CorpoMedia } from "@/components/corpo/CorpoMedia";
import { acts, type Chapter } from "@/lib/pausa-content";
import { PausaFrame } from "./PausaFrame";
import "./collage.css";

const [fisio, pilates] = acts;
const [eco, ecoInvasiva, ...tratamientos] = fisio.chapters;

/** Una foto en arco o píldora con su texto debajo, sobre el fondo de la vista. `--i` escalona la entrada. */
const Photo = ({ chapter, index, className }: { chapter: Chapter; index: number; className: string }) => (
  <figure className={`collage-photo collage-reveal ${className}`} style={{ "--i": index } as CSSProperties}>
    <div className="collage-frame"><CorpoMedia slot={chapter.slot} alt="" /></div>
    <figcaption>
      <h3>{chapter.title}</h3>
      {chapter.text && <p>{chapter.text}</p>}
    </figcaption>
  </figure>
);

/**
 * Propuesta «Collage»: cada vista llena la pantalla con fotos de distinto tamaño que se solapan,
 * en arco y en píldora, sobre grandes discos de tono propio, con el texto debajo de cada una. Los colores y las fuentes son los de Pausa.
 */
const Collage = () => (
  <PausaFrame path="/collage" className="collage-page" revealSelector=".collage-reveal">
    {/* Fisioterapia, vista 1: las dos ecografías */}
    <section id={fisio.anchor} data-scroll-align="start" className="collage-view collage-view--eco" aria-labelledby="collage-fisio">
      <div className="collage-intro collage-reveal">
        <h2 id="collage-fisio">{fisio.title}</h2>
        <p>{fisio.lead}</p>
      </div>
      <Photo chapter={eco} index={1} className="collage-eco" />
      <Photo chapter={ecoInvasiva} index={2} className="collage-eco-invasiva" />
    </section>

    {/* Fisioterapia, vista 2: el resto de tratamientos */}
    <section className="collage-view collage-view--rest" aria-label="Tratamientos de fisioterapia">
      <div className="collage-cascade">
        {tratamientos.map((chapter, i) => (
          <Photo key={chapter.slot} chapter={chapter} index={i} className={`collage-cascade-${i + 1}`} />
        ))}
      </div>
      <a className="pausa-button pausa-button--dark collage-cta" href={fisio.ctaUrl} target="_blank" rel="noopener noreferrer">
        {fisio.cta}
      </a>
    </section>

    {/* Pilates: una sola vista */}
    <section id={pilates.anchor} data-scroll-align="start" className="collage-view collage-view--pilates" aria-labelledby="collage-pilates">
      <div className="collage-intro collage-reveal">
        <h2 id="collage-pilates">{pilates.title}</h2>
        <p>{pilates.lead}</p>
        <a className="pausa-button" href={pilates.ctaUrl} target="_blank" rel="noopener noreferrer">{pilates.cta}</a>
      </div>
      <div className="collage-fan">
        {pilates.chapters.map((chapter, i) => (
          <Photo key={chapter.slot} chapter={chapter} index={i + 1} className={`collage-fan-${i + 1}`} />
        ))}
      </div>
    </section>
  </PausaFrame>
);

export default Collage;

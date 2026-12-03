import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import heroFisioPhoto from "@/assets/pausa-hero-fisio.webp";
import heroPilatesPhoto from "@/assets/pausa-hero-pilates.webp";
import { CorpoLogo } from "@/components/corpo/CorpoLogo";
import { CorpoMap } from "@/components/corpo/CorpoMap";
import { ProposalBar } from "@/components/corpo/ProposalBar";
import { useHeroFocus } from "@/hooks/use-hero-focus";
import { useReveal } from "@/hooks/use-reveal";
import { corpo } from "@/lib/corpo";
import { heroItems, heroTitles, ROTATE_MS } from "@/lib/pausa-content";
import { scrollToHashLink } from "@/lib/smooth-scroll";
import "./pausa.css";

type PausaFrameProps = {
  /** Ruta de la propuesta, para el selector flotante y el logo. */
  path: string;
  /** Clase extra del contenedor, para colgar los estilos de cada propuesta. */
  className: string;
  /** Elementos que aparecen al entrar en pantalla (`is-visible`). */
  revealSelector: string;
  /** Las vistas de fisioterapia y Pilates. */
  children: ReactNode;
};

/**
 * Marco compartido de las propuestas derivadas de Pausa: barra superior, portada con el titular
 * que cambia, contacto y pie. Cada propuesta solo aporta las vistas de los servicios.
 */
export const PausaFrame = ({ path, className, revealSelector, children }: PausaFrameProps) => {
  const pageRef = useRef<HTMLElement>(null);
  const { focus, autoplay, choose } = useHeroFocus();
  const [scrolled, setScrolled] = useState(false);
  useReveal(pageRef, revealSelector);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <main ref={pageRef} className={`pausa-page ${className}`} onClick={scrollToHashLink}>
      <header className={`pausa-nav${scrolled ? " is-solid" : ""}`}>
        <a href={path} className="pausa-logo-link" aria-label="Clínica Corpo, inicio">
          <CorpoLogo className="pausa-logo" showTagline={false} />
        </a>
        <nav aria-label="Secciones">
          <a href="#fisioterapia">Fisioterapia</a>
          <a href="#pilates">Pilates</a>
          <a href="#contacto">Contacto</a>
        </nav>
        <a className="pausa-button pausa-button--small" href={corpo.bookingUrl} target="_blank" rel="noopener noreferrer">Pedir cita ↗</a>
      </header>

      <section className="pausa-hero" aria-labelledby="pausa-title">
        <div className="pausa-hero-content">
          <p className="pausa-eyebrow">Clínica Corpo · Ronda Sur, Murcia</p>
          <h1 id="pausa-title" key={focus}>
            <em>{heroTitles[focus]}</em>
          </h1>

          <ul className="pausa-hero-switch" style={{ "--rotate": `${ROTATE_MS}ms` } as CSSProperties}>
            {heroItems.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  className={`${focus === item.id ? "is-active" : ""}${autoplay ? " is-timed" : ""}`}
                  onMouseEnter={() => choose(item.id)}
                  onFocus={() => choose(item.id)}
                >
                  <span className="pausa-hero-index">{item.index}</span>
                  <strong>{item.title}</strong>
                  <span>{item.text}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="pausa-reels" aria-hidden="true">
          {heroItems.map((item) => (
            <div
              key={item.id}
              className={`pausa-reel pausa-reel--${item.id}${focus === item.id ? " is-active" : ""}`}
              onMouseEnter={() => choose(item.id)}
            >
              <img src={item.id === "fisio" ? heroFisioPhoto.src : heroPilatesPhoto.src} alt="" loading="eager" decoding="async" fetchPriority="high" />
              <span className="pausa-reel-label">{item.title}</span>
            </div>
          ))}
        </div>
      </section>

      {children}

      <section id="contacto" data-scroll-align="start" className="pausa-contact" aria-labelledby="pausa-contact-title">
        <div className="pausa-contact-copy">
          <p className="pausa-eyebrow">Contacto</p>
          <h2 id="pausa-contact-title">Ven a vernos.</h2>
          <a className="pausa-phone" href={corpo.phoneUrl}>{corpo.phone}</a>
          <address>{corpo.addressLines[0]}<br />{corpo.addressLines[1]}</address>
          <a className="pausa-mail" href={corpo.emailUrl}>{corpo.email}</a>
          <div className="pausa-contact-actions">
            <a className="pausa-button pausa-button--dark" href={corpo.bookingUrl} target="_blank" rel="noopener noreferrer">Pedir cita ↗</a>
            <a className="pausa-button pausa-button--ghost" href={corpo.whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <a className="pausa-button pausa-button--ghost" href={corpo.directionsUrl} target="_blank" rel="noopener noreferrer">Cómo llegar</a>
          </div>
        </div>
        <CorpoMap variant="pausa" className="pausa-map" />
      </section>

      <footer className="pausa-footer">
        <CorpoLogo className="pausa-footer-logo" showTagline={false} />
        <div>
          <span>Fisioterapia y Pilates Máquina en Ronda Sur, Murcia</span>
          <a href={corpo.instagramUrl} target="_blank" rel="noopener noreferrer">@clinicacorpomurcia ↗</a>
        </div>
      </footer>

      <ProposalBar current={path} />
    </main>
  );
};

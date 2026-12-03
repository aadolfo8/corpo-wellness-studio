import { useEffect, useRef, useState, type CSSProperties } from "react";
import heroFisioPhoto from "@/assets/pausa-hero-fisio.webp";
import heroPilatesPhoto from "@/assets/pausa-hero-pilates.webp";
import { CorpoLogo } from "@/components/corpo/CorpoLogo";
import { CorpoMap } from "@/components/corpo/CorpoMap";
import { CorpoMedia } from "@/components/corpo/CorpoMedia";
import { ProposalBar } from "@/components/corpo/ProposalBar";
import { useReveal } from "@/hooks/use-reveal";
import { corpo } from "@/lib/corpo";
import { acts, heroItems, ROTATE_MS, type Act, type Focus } from "@/lib/pausa-content";
import { prefersReducedMotion, scrollToHashLink } from "@/lib/smooth-scroll";
import "./pausa.css";

const pad = (n: number) => String(n).padStart(2, "0");

/** Un acto: cabecera, lista de capítulos y un escenario fijo cuya imagen cambia con el capítulo que cruza el centro. */
const ActSection = ({ act }: { act: Act }) => {
  const listRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const list = listRef.current;
    if (!list || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
      }),
      { rootMargin: "-50% 0px -50% 0px" },
    );
    list.querySelectorAll(".pausa-chapter").forEach((chapter) => observer.observe(chapter));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id={act.anchor}
      data-scroll-align="start"
      className={`pausa-act pausa-act--${act.id}`}
      aria-labelledby={`pausa-act-${act.id}`}
    >
      <header className="pausa-act-head pausa-reveal">
        <span className="pausa-act-index">{act.index}</span>
        <h2 id={`pausa-act-${act.id}`}>{act.title}</h2>
        <p>{act.lead}</p>
      </header>

      <div className="pausa-act-body">
        <div className="pausa-stage" aria-hidden="true">
          {act.chapters.map((chapter, index) => (
            <div key={chapter.title} className={`pausa-stage-layer${index === active ? " is-active" : ""}`}>
              <CorpoMedia slot={chapter.slot} alt="" />
            </div>
          ))}
          <p className="pausa-stage-counter">
            <span>{act.title}</span>
            <span>{pad(active + 1)} / {pad(act.chapters.length)}</span>
          </p>
        </div>

        <ol ref={listRef} className="pausa-chapter-list">
          {act.chapters.map((chapter, index) => (
            <li key={chapter.title} data-index={index} className={`pausa-chapter${index === active ? " is-active" : ""}`}>
              <figure className="pausa-chapter-media">
                <CorpoMedia slot={chapter.slot} alt="" />
              </figure>
              <p className="pausa-chapter-act">{act.index}.{index + 1} · {act.title}</p>
              <h3>{chapter.title}</h3>
              {chapter.text && <p className="pausa-chapter-text">{chapter.text}</p>}
              {index === act.chapters.length - 1 && (
                <a
                  className={`pausa-button${act.id === "fisio" ? " pausa-button--dark" : ""}`}
                  href={act.ctaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {act.cta}
                </a>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

/**
 * Propuesta «Pausa»: cinematográfica y lenta. Reels verticales en la portada, un acto por servicio
 * (cada uno con su color y su lado) con una imagen fija que cambia al bajar, y un pie discreto.
 */
const Pausa = () => {
  const pageRef = useRef<HTMLElement>(null);
  const [heroFocus, setHeroFocus] = useState<Focus>("fisio");
  const [autoplay, setAutoplay] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  useReveal(pageRef, ".pausa-reveal");

  // La portada alterna sola entre los dos servicios hasta que la persona elige uno.
  useEffect(() => {
    if (prefersReducedMotion()) setAutoplay(false);
  }, []);

  useEffect(() => {
    if (!autoplay) return;
    const timer = window.setTimeout(() => setHeroFocus((focus) => (focus === "fisio" ? "pilates" : "fisio")), ROTATE_MS);
    return () => window.clearTimeout(timer);
  }, [heroFocus, autoplay]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const chooseHero = (focus: Focus) => {
    setHeroFocus(focus);
    setAutoplay(false);
  };

  return (
    <main ref={pageRef} className="pausa-page" onClick={scrollToHashLink}>
      <header className={`pausa-nav${scrolled ? " is-solid" : ""}`}>
        <a href="/pausa" className="pausa-logo-link" aria-label="Clínica Corpo, inicio">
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
          <h1 id="pausa-title" key={heroFocus}>
            <em>{heroFocus === "fisio" ? "Centro de fisioterapia especializada" : "Fuerza, control, equilibrio"}</em>
          </h1>

          <ul className="pausa-hero-switch" style={{ "--rotate": `${ROTATE_MS}ms` } as CSSProperties}>
            {heroItems.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  className={`${heroFocus === item.id ? "is-active" : ""}${autoplay ? " is-timed" : ""}`}
                  onMouseEnter={() => chooseHero(item.id)}
                  onFocus={() => chooseHero(item.id)}
                >
                  <span className="pausa-hero-index">{item.index}</span>
                  <strong>{item.title}</strong>
                  <span>{item.text}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Fotos de la clínica: la sala de fisioterapia y la de Pilates, en dos marcos cuadrados. */}
        <div className="pausa-reels" aria-hidden="true">
          {heroItems.map((item) => (
            <div
              key={item.id}
              className={`pausa-reel pausa-reel--${item.id}${heroFocus === item.id ? " is-active" : ""}`}
              onMouseEnter={() => chooseHero(item.id)}
            >
              <img src={item.id === "fisio" ? heroFisioPhoto.src : heroPilatesPhoto.src} alt="" loading="eager" decoding="async" fetchPriority="high" />
              <span className="pausa-reel-label">{item.title}</span>
            </div>
          ))}
        </div>
      </section>

      {acts.map((act) => <ActSection key={act.id} act={act} />)}

      <section id="contacto" data-scroll-align="start" className="pausa-contact" aria-labelledby="pausa-contact-title">
        <div className="pausa-contact-copy pausa-reveal">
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

      <ProposalBar current="/pausa" />
    </main>
  );
};

export default Pausa;

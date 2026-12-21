import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
// Fotos de referencia de Unsplash (https://unsplash.com/license).
// Jakub Klucký · https://unsplash.com/photos/oAvwAKFiU7Q
import focoFisio from "@/assets/foco-fisio.webp";
// Ahmet Kurt · https://unsplash.com/photos/2sXYx7sd-kg
import focoPilates from "@/assets/foco-pilates.webp";
import { CorpoLogo } from "@/components/corpo/CorpoLogo";
import { CorpoMap } from "@/components/corpo/CorpoMap";
import { ProposalBar } from "@/components/corpo/ProposalBar";
import { useHeroFocus } from "@/hooks/use-hero-focus";
import { ArrowDownRight, ArrowUpRight, MapPin, X } from "lucide-react";
import { corpo } from "@/lib/corpo";
import { heroItems, heroTitles, ROTATE_MS } from "@/lib/pausa-content";
import { scrollToHashLink } from "@/lib/smooth-scroll";
import "./pausa.css";
import "./compact.css";

const sections = [
  { id: "fisioterapia", label: "Fisioterapia" },
  { id: "pilates", label: "Pilates" },
  { id: "contacto", label: "Contacto" },
];

type PausaFrameProps = {
  variant: "foco" | "foco-scroll" | "arco" | "umbral";
  children: ReactNode;
};

export const ServiceLead = ({ text }: { text: string }) => {
  const [expanded, setExpanded] = useState(false);
  const cut = text.indexOf(". ") + 1;
  if (!cut) return <p>{text}</p>;
  return (
    <p>
      {text.slice(0, cut)}
      <span className={expanded ? "" : "compact-extra"}>{text.slice(cut)}</span>{" "}
      <button className="compact-more" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
        {expanded ? "Leer menos" : "Leer más"}
      </button>
    </p>
  );
};

export const PausaFrame = ({ variant, children }: PausaFrameProps) => {
  const continuous = variant !== "foco";
  const photos = { fisio: focoFisio, pilates: focoPilates };
  const contact = useRef<HTMLDialogElement>(null);
  const { focus, autoplay, choose } = useHeroFocus();
  const [scrolled, setScrolled] = useState(false);
  const [section, setSection] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      if (!continuous) return;
      // La sección activa es la última que ha pasado la mitad de la pantalla; al final de la página, siempre Contacto.
      const atEnd = window.scrollY > 40 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const passed = sections.filter(({ id }) => {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        return top !== undefined && top <= window.innerHeight / 2;
      });
      setSection(atEnd ? "contacto" : passed[passed.length - 1]?.id ?? "");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [continuous]);

  const address = <address>{corpo.addressLines[0]}<br />{corpo.addressLines[1]}</address>;
  const map = <CorpoMap variant="pausa" className="pausa-map" />;
  const contactContent = (
    <>
      <section id="contacto" className="pausa-contact" aria-labelledby="pausa-contact-title">
        <div className="pausa-contact-copy">
          <p className="pausa-eyebrow">Contacto</p>
          <h2 id="pausa-contact-title">Ven a vernos.</h2>
          <a className="pausa-phone" href={corpo.phoneUrl}>{corpo.phone}</a>
          {!continuous && address}
          <a className="pausa-mail" href={corpo.emailUrl}>{corpo.email}</a>
          <div className="pausa-contact-actions">
            <a className="pausa-button pausa-button--dark" href={corpo.bookingUrl} target="_blank" rel="noopener noreferrer">Pedir cita ↗</a>
            <a className="pausa-button pausa-button--ghost" href={corpo.whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            {!continuous && <a className="pausa-button pausa-button--ghost" href={corpo.directionsUrl} target="_blank" rel="noopener noreferrer">Cómo llegar</a>}
          </div>
        </div>
        {continuous ? (
          <div className="foco-location">
            {map}
            <div>
              <MapPin size={20} strokeWidth={1.5} aria-hidden="true" />
              {address}
              <a href={corpo.directionsUrl} target="_blank" rel="noopener noreferrer">
                Cómo llegar <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        ) : map}
      </section>
      <footer className="pausa-footer">
        <CorpoLogo className="pausa-footer-logo" showTagline={false} />
        <div>
          {!continuous && <span>Fisioterapia y Pilates Máquina en Ronda Sur, Murcia</span>}
          <a href={corpo.instagramUrl} target="_blank" rel="noopener noreferrer">@clinicacorpomurcia ↗</a>
        </div>
        {!continuous && <small className="foco-credits">
          Fotos: <a href="https://commons.wikimedia.org/wiki/File:Dry_Needling_on_forearm_2.jpg">Azoma</a>
          {" y "}<a href="https://commons.wikimedia.org/wiki/File:IPK.JPG">Enter</a>
          {" · "}<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>
        </small>}
      </footer>
    </>
  );

  return (
    <main className={`pausa-page compact ${variant === "foco-scroll" ? "foco" : variant}${continuous ? " foco-scroll" : ""}`} onClick={continuous ? scrollToHashLink : undefined}>
      <header className={`pausa-nav${scrolled ? " is-solid" : ""}`}>
        <a href="#inicio" className="pausa-logo-link" aria-label="Clínica Corpo, inicio">
          <CorpoLogo className="pausa-logo" showTagline={false} />
        </a>
        <nav aria-label="Secciones">
          {sections.map(({ id, label }) => !continuous && id === "contacto" ? (
            <button key={id} onClick={() => contact.current?.showModal()} aria-haspopup="dialog">{label}</button>
          ) : (
            <a key={id} href={`#${id}`} aria-current={section === id ? "location" : undefined}>{label}</a>
          ))}
        </nav>
        <a className="pausa-button pausa-button--small" href={corpo.bookingUrl} target="_blank" rel="noopener noreferrer">Pedir cita ↗</a>
      </header>

      <section id="inicio" className="pausa-hero" aria-labelledby="pausa-title">
        <div className="pausa-hero-content">
          <p className="pausa-eyebrow">Clínica Corpo · Ronda Sur, Murcia</p>
          {variant === "arco" ? (
            <h1 id="pausa-title">Fisioterapia <em>y Pilates Máquina</em></h1>
          ) : (
            <h1 id="pausa-title" key={focus}>
              <em>{heroTitles[focus]}</em>
            </h1>
          )}

          <ul className="pausa-hero-switch" style={{ "--rotate": `${ROTATE_MS}ms` } as CSSProperties}>
            {heroItems.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  className={`${focus === item.id ? "is-active" : ""}${autoplay ? " is-timed" : ""}`}
                  onMouseEnter={() => choose(item.id)}
                  onFocus={() => choose(item.id)}
                >
                  <span className="pausa-hero-index">{item.index}<ArrowDownRight aria-hidden size={19} /></span>
                  <strong>{item.title}</strong>
                  <span>{item.text}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="compact-cover" aria-hidden="true">
          {heroItems.map((item) => (
            <div
              key={item.id}
              className={focus === item.id ? "is-active" : ""}
            >
              <img src={photos[item.id].src} alt="" loading="eager" decoding="async" fetchPriority={focus === item.id ? "high" : "auto"} />
            </div>
          ))}
        </div>
      </section>

      {children}

      {continuous ? contactContent : (
        <dialog ref={contact} className="compact-dialog" aria-labelledby="pausa-contact-title">
          <button className="compact-close" onClick={() => contact.current?.close()} aria-label="Cerrar contacto"><X /></button>
          {contactContent}
        </dialog>
      )}
      <ProposalBar current={variant === "foco-scroll" ? "/" : `/${variant}`} />
    </main>
  );
};

import type { MediaSlot } from "@/lib/instagram-media";
import { corpo } from "@/lib/corpo";

export type Focus = "fisio" | "pilates";

/** Cada cuánto cambia sola la portada entre fisioterapia y Pilates. */
export const ROTATE_MS = 7000;

export const heroItems: { id: Focus; index: string; title: string; text: string; href: string }[] = [
  { id: "fisio", index: "01", title: "Fisioterapia", text: "Con ecógrafo en consulta", href: "#fisioterapia" },
  { id: "pilates", index: "02", title: "Pilates Máquina", text: "Reformer en grupos reducidos", href: "#pilates" },
];

export type Chapter = { title: string; text?: string; slot: MediaSlot };

export type Act = {
  id: Focus;
  anchor: string;
  index: string;
  title: string;
  lead: string;
  cta: string;
  ctaUrl: string;
  chapters: Chapter[];
};

/** Dos actos: cada uno con su color y su lado, para que al bajar se note el cambio de servicio. */
export const acts: Act[] = [
  {
    id: "fisio",
    anchor: "fisioterapia",
    index: "01",
    title: "Fisioterapia",
    lead: "Cada persona es única, y su tratamiento también debe serlo. Por eso, comenzamos con una valoración exhaustiva e individualizada para conocer tus necesidades y encontrar el origen de tu problema. A partir de ahí, diseñamos un plan de tratamiento totalmente adaptado a ti, que evoluciona según tus avances y las necesidades de cada momento, acompañándote en cada etapa de tu recuperación.",
    cta: "Pedir cita de fisioterapia ↗",
    ctaUrl: corpo.bookingUrl,
    chapters: [
      {
        slot: "ecografia",
        title: "Ecografía en consulta",
        text: "Diagnóstico, valoración y tratamiento de patologías",
      },
      {
        slot: "ecografia-invasiva",
        title: "Ecografía invasiva",
        text: "Punción seca ecoguiada, electrolisis percutánea (EPI) y neuromodulación ecoguiada",
      },
      {
        slot: "fisio-diatermia",
        title: "Diatermia (INDIBA)",
        text: "Lesiones musculares, articulares, postoperatorio, dolor agudo y crónico",
      },
      {
        slot: "fisio-ondas",
        title: "Ondas de choque",
        text: "Tendinopatías, tendinosis y calcificaciones",
      },
      {
        slot: "fisio-presoterapia",
        title: "Presoterapia",
        text: "Recuperaciones deportivas, retención de líquidos, linfedema y lipedema",
      },
      {
        slot: "fisio-readaptacion",
        title: "Readaptación deportiva",
      },
      {
        slot: "fisio-atm",
        title: "ATM",
      },
    ],
  },
  {
    id: "pilates",
    anchor: "pilates",
    index: "02",
    title: "Pilates Máquina",
    lead: "Fuerza, control y movilidad sobre el Reformer en grupos reducidos.",
    cta: "Reservar clase de Pilates ↗",
    ctaUrl: corpo.whatsappUrl,
    chapters: [
      {
        slot: "pilates-1",
        title: "Primera clase",
        text: "Adaptamos personalmente cada ejercicio",
      },
      {
        slot: "pilates-2",
        title: "Grupo reducido",
      },
      {
        slot: "pilates-3",
        title: "Progresión",
        text: "Adaptamos muelles y ejercicios a medida que avanzas",
      },
    ],
  },
];


/** Titular de la portada según el servicio que está activo. */
export const heroTitles: Record<Focus, string> = {
  fisio: "Centro de fisioterapia especializada",
  pilates: "Fuerza, control, equilibrio",
};

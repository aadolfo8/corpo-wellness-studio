import { acts } from "@/lib/pausa-content";
import type { MediaSlot } from "@/lib/instagram-media";
import ecografia from "@/assets/foco/ecografia.webp";
import ecoGuiada from "@/assets/foco/eco-guiada.webp";
import indiba from "@/assets/foco/indiba.webp";
import ondas from "@/assets/foco/ondas.webp";
import presoterapia from "@/assets/foco/botas.webp";
import atm from "@/assets/foco/atm.webp";
import readaptacion from "@/assets/foco/readaptacion.webp";
import pilates from "@/assets/foco/pilates.webp";
import FocoGallery from "./FocoGallery";
import { PausaFrame } from "./PausaFrame";
import "./foco-scroll.css";

// Referencias de Foco II. Pendiente autorización de EPTE, INDIBA y EXO para publicación.
const photos: Partial<Record<MediaSlot, string>> = {
  ecografia: ecografia.src, // https://unsplash.com/photos/ZL-xUYvkaKM
  "ecografia-invasiva": ecoGuiada.src, // https://epte.es/wp-content/uploads/2024/12/Diseno-sin-titulo-6.jpg
  // CT9 sobre el fondo de consulta de https://unsplash.com/photos/oAvwAKFiU7Q
  "fisio-diatermia": indiba.src, // https://indiba.com/es/products/ct9/
  "fisio-ondas": ondas.src, // https://unsplash.com/photos/vIb5HzilzBs
  "fisio-presoterapia": presoterapia.src, // Aurore Fouchez · https://hello-exo.com/cdn/shop/files/EXO_-_2024_-_AURORE_FOUCHEZ-1013.jpg
  "fisio-readaptacion": readaptacion.src, // https://unsplash.com/photos/5uLbdKsUXMg
  "fisio-atm": atm.src, // https://unsplash.com/photos/16mHHrY3PUk
  "pilates-2": pilates.src, // https://unsplash.com/photos/Zp4APUiwEsM
};

export default function FocoScroll({ variant = "foco-scroll" }: { variant?: "foco-scroll" | "arco" | "umbral" }) {
  return (
    <PausaFrame variant={variant}>
      {acts.map(act => <FocoGallery key={act.id} act={act} automatic photos={photos} />)}
    </PausaFrame>
  );
}

import { acts } from "@/lib/pausa-content";
import FocoGallery from "./FocoGallery";
import { PausaFrame } from "./PausaFrame";

export default function Foco() {
  return (
    <PausaFrame variant="foco">
      {acts.map(act => <FocoGallery key={act.id} act={act} />)}
    </PausaFrame>
  );
}

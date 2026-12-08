import { useWindController } from "../utils/windController";
import WinterCanvasScene from "./background/WinterCanvasScene";

export default function Background() {
  useWindController();

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none"
    >
      <WinterCanvasScene />
    </div>
  );
}

import type { SceneMap } from "../../../../engine/full-visual/src/engine/Stage";
import { HookScene } from "./01.hook";
import { TekananScene } from "./02.tekanan";
import { EmboliScene } from "./03.emboli";
import { JantungScene } from "./04.jantung";
import { IsengScene } from "./05.iseng";
import { KendaliScene } from "./06.kendali";
import { ClosingScene } from "./07.closing";

export const scenes: SceneMap = {
  hook: HookScene,
  tekanan: TekananScene,
  emboli: EmboliScene,
  jantung: JantungScene,
  iseng: IsengScene,
  kendali: KendaliScene,
  closing: ClosingScene,
};

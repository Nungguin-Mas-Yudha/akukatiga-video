import type { SceneMap } from "../../../../engine/full-visual/src/engine/Stage";
import { HookScene } from "./01.hook";
import { TekananScene } from "./02.tekanan";
import { RoketScene } from "./03.roket";
import { TembokScene } from "./04.tembok";
import { LedakanScene } from "./05.ledakan";
import { KendaliScene } from "./06.kendali";
import { ClosingScene } from "./07.closing";

export const scenes: SceneMap = {
  hook: HookScene,
  tekanan: TekananScene,
  roket: RoketScene,
  tembok: TembokScene,
  ledakan: LedakanScene,
  kendali: KendaliScene,
  closing: ClosingScene,
};

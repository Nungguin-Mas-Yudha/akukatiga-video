import type { SceneMap } from "../../../../engine/full-visual/src/engine/Stage";
import { HookScene } from "./01.hook";
import { EntanglementScene } from "./02.entanglement";
import { RefleksScene } from "./03.refleks";
import { TorsiScene } from "./04.torsi";
import { LaranganScene } from "./05.larangan";
import { KendaliScene } from "./06.kendali";
import { ClosingScene } from "./07.closing";

export const scenes: SceneMap = {
  hook: HookScene,
  entanglement: EntanglementScene,
  refleks: RefleksScene,
  torsi: TorsiScene,
  larangan: LaranganScene,
  kendali: KendaliScene,
  closing: ClosingScene,
};

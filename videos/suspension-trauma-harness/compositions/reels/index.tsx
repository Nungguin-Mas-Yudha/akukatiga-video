import type { SceneMap } from "../../../../engine/full-visual/src/engine/Stage";
import { HookScene } from "./01.hook";
import { MekanismeScene } from "./02.mekanisme";
import { DampakScene } from "./03.dampak";
import { ReflowScene } from "./04.reflow";
import { PertolonganScene } from "./05.pertolongan";
import { KendaliScene } from "./06.kendali";
import { ClosingScene } from "./07.closing";

export const scenes: SceneMap = {
  hook: HookScene,
  mekanisme: MekanismeScene,
  dampak: DampakScene,
  reflow: ReflowScene,
  pertolongan: PertolonganScene,
  kendali: KendaliScene,
  closing: ClosingScene,
};

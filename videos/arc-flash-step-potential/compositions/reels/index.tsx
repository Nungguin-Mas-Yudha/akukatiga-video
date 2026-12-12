import type { SceneMap } from "../../../../engine/full-visual/src/engine/Stage";
import { HookScene } from "./01.hook";
import { ArcFlashScene } from "./02.arcflash";
import { MatahariScene } from "./03.matahari";
import { StepScene } from "./04.step";
import { KeluarScene } from "./05.keluar";
import { KendaliScene } from "./06.kendali";
import { ClosingScene } from "./07.closing";

export const scenes: SceneMap = {
  hook: HookScene,
  arcflash: ArcFlashScene,
  matahari: MatahariScene,
  step: StepScene,
  keluar: KeluarScene,
  kendali: KendaliScene,
  closing: ClosingScene,
};

import type { SessionRecharge } from "../domaine/session-recharge.ts";

export interface Tarif {
  calculerCout(s: SessionRecharge): number;
}

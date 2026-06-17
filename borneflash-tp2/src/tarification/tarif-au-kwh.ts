import type { Tarif } from "./tarif.ts";
import type { SessionRecharge } from "../domaine/session-recharge.ts";

export class TarifAuKwh implements Tarif {
  private prixKParwh: number;

  constructor(prixKParwh: number) {
    this.prixKParwh = prixKParwh;
  }

  calculerCout(s: SessionRecharge): number {
    return this.prixKParwh * s.getEnergieKwh();
  }
}

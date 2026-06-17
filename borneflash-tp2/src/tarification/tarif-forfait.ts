import type { SessionRecharge } from "../domaine/session-recharge.ts";
import type { Tarif } from "./tarif.ts";

export class TarifForfait implements Tarif {
  private montant: number;

  constructor(montant: number) {
    this.montant = montant;
  }

  calculerCout(s: SessionRecharge): number {
    return this.montant;
  }
}

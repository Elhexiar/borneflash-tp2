import type { EtatBorne } from "../etat-borne/etat-borne.ts";
import { BorneEtatLibre } from "../etat-borne/etat-borne-libre.ts";
import { SessionRecharge } from "./session-recharge.ts";

export class Borne {
  private id: string;
  private etat: EtatBorne;
  private sessionEnCours: SessionRecharge | null;

  constructor(id: string) {
    this.id = id;
    this.etat = new BorneEtatLibre();
    this.sessionEnCours = null;
  }

  demarrerSession(session: SessionRecharge): boolean {
    const result = this.etat.demarrerSession(this, session);
    if (result) {
      this.SetSessionEnCours(session);
    }
    return result;
  }

  terminerSession(): boolean {
    const result = this.etat.terminerSession(this);
    if (result) {
      this.SetSessionEnCours(null);
    }
    return result;
  }

  getEtat(): EtatBorne {
    return this.etat;
  }

  setEtat(etat: EtatBorne): void {
    this.etat = etat;
  }

  getSessionEnCours(): SessionRecharge | null {
    return this.sessionEnCours;
  }

  SetSessionEnCours(session: SessionRecharge | null): void {
    this.sessionEnCours = session;
  }

  getId(): string {
    return this.id;
  }
}

import type { Tarif } from "../tarification/tarif.ts";
import type { ObservateurSession } from "../notification/observateur-session.ts";
import type { Borne } from "./borne.ts";

export class SessionRecharge {
  private idSession: string;
  private tarif: Tarif;
  private energieKwh: number;
  private puissanceKwh: number;
  private borne: Borne;
  private createdAt: Date;

  private observateurs: ObservateurSession[] = [];

  constructor(
    idSession: string,
    borne: Borne,
    energieKwh: number,
    puissanceKwh: number,
    tarif: Tarif,
  ) {
    this.idSession = idSession;
    this.tarif = tarif;
    this.energieKwh = energieKwh;
    this.puissanceKwh = puissanceKwh;
    this.borne = borne;
    this.createdAt = new Date();
  }

  terminer() {
    this.observateurs.forEach((o) => o.surSessionTerminee(this));
  }

  addObservateur(o: ObservateurSession) {
    this.observateurs.push(o);
  }

  removeObservateur(o: ObservateurSession) {
    this.observateurs = this.observateurs.filter((obs) => obs !== o);
  }

  public cout(): number {
    return this.tarif.calculerCout(this);
  }

  public getIdBorne(): string {
    return this.borne.getId();
  }

  public getEnergieKwh(): number {
    return this.energieKwh;
  }

  public getPuissanceKwh(): number {
    return this.puissanceKwh;
  }

  public getCreatedAt(): Date {
    return this.createdAt;
  }

  public getSessionId(): string {
    return this.idSession;
  }
}

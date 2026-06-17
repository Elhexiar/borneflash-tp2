import type { SessionRecharge } from "../domaine/session-recharge.ts";
import type { Tarif } from "./tarif.ts";

export class TarifHeureCreuse implements Tarif {
  private prixParKwhHeureCreuse: number;
  private prixParKwhHeurePleine: number;
  private heureDebutCreuse: number = 22; // 22h
  private heureFinCreuse: number = 6; // 6h

  private dureeDeCharge: Date = new Date(0, 0, 0, 1, 0, 0); // 1h

  constructor(prixParKwhHeureCreuse: number, prixParKwhHeurePleine: number) {
    this.prixParKwhHeureCreuse = prixParKwhHeureCreuse;
    this.prixParKwhHeurePleine = prixParKwhHeurePleine;
  }

  calculerCout(s: SessionRecharge): number {
    const dateCreation = s.getCreatedAt();
    const heureDeCharge = s.getEnergieKwh() / s.getPuissanceKwh(); // en heures
    const dateFinDeCharge = new Date(
      dateCreation.getTime() + heureDeCharge * 60 * 60 * 1000,
    );

    let montantHeureCreuse = 0;
    let montantHeurePleine = 0;

    if (
      dateCreation.getHours() >= this.heureDebutCreuse &&
      dateFinDeCharge.getHours() < this.heureFinCreuse
    ) {
      // Toute la charge est en heures creuses
      montantHeureCreuse = s.getEnergieKwh() * this.prixParKwhHeureCreuse;
      montantHeurePleine = 0;

      return montantHeureCreuse + montantHeurePleine;
    }

    if (
      dateCreation.getHours() >= this.heureFinCreuse &&
      dateFinDeCharge.getHours() <= this.heureDebutCreuse
    ) {
      // Toute la charge est en heures pleines
      montantHeureCreuse = 0;
      montantHeurePleine = s.getEnergieKwh() * this.prixParKwhHeurePleine;

      return montantHeureCreuse + montantHeurePleine;
    }

    // Partie de la charge en heures creuses et partie en heures pleines
    if (dateCreation.getHours() < this.heureFinCreuse) {
      const dureeHeureCreuse =
        Math.min(this.heureFinCreuse, dateFinDeCharge.getHours()) -
        dateCreation.getHours();
      montantHeureCreuse =
        ((dureeHeureCreuse * s.getEnergieKwh()) / heureDeCharge) *
        this.prixParKwhHeureCreuse;
    }

    if (dateFinDeCharge.getHours() > this.heureDebutCreuse) {
      const dureeHeurePleine =
        dateFinDeCharge.getHours() -
        Math.max(this.heureDebutCreuse, dateCreation.getHours());
      montantHeurePleine =
        ((dureeHeurePleine * s.getEnergieKwh()) / heureDeCharge) *
        this.prixParKwhHeurePleine;
    }

    return montantHeureCreuse + montantHeurePleine;
  }
}

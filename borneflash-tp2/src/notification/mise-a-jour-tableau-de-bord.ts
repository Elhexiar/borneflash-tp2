import type { SessionRecharge } from "../domaine/session-recharge.ts";
import type { ObservateurSession } from "./observateur-session.ts";

export class MiseAJourTableauDeBord implements ObservateurSession {
  surSessionTerminee(s: SessionRecharge): void {
    console.log(
      `Mise à jour du tableau de bord pour la session terminée sur la borne ${s.getIdBorne()}`,
    );
  }
}

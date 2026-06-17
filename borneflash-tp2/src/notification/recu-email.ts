import type { SessionRecharge } from "../domaine/session-recharge.ts";
import type { ObservateurSession } from "./observateur-session.ts";

export class RecuEmail implements ObservateurSession {
  surSessionTerminee(s: SessionRecharge): void {
    console.log(
      `Envoi du reçu par email pour une session sur borne ${s.getIdBorne()}`,
    );
  }
}

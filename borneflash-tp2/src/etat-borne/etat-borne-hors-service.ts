import type { EtatBorne } from "./etat-borne.ts";
import type { Borne } from "../domaine/borne.ts";
import { SessionRecharge } from "../domaine/session-recharge.ts";

export class BorneEtatHorsService implements EtatBorne {
  demarrerSession(borne: Borne, session: SessionRecharge): boolean {
    console.log(
      "Impossible de démarrer la session : " +
        session.getSessionId() +
        ". La borne est hors service. borne : " +
        borne.getId(),
    );
    return false;
  }

  terminerSession(borne: Borne): boolean {
    console.log(
      "Impossible de terminer la session : " +
        borne.getSessionEnCours()?.getSessionId() +
        ". La borne est hors service. borne : " +
        borne.getId(),
    );
    return false;
  }
}

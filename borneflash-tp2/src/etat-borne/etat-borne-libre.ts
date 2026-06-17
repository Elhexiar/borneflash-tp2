import type { EtatBorne } from "./etat-borne.ts";
import { BorneEtatOccupee } from "./etat-borne-occupee.ts";
import { Borne } from "../domaine/borne.ts";
import type { SessionRecharge } from "../domaine/session-recharge.ts";

export class BorneEtatLibre implements EtatBorne {
  demarrerSession(borne: Borne, session: SessionRecharge): boolean {
    borne.setEtat(new BorneEtatOccupee());
    console.log(
      "Session : " +
        session.getSessionId() +
        " démarrée avec succès. borne : " +
        borne.getId(),
    );
    return true;
  }

  terminerSession(borne: Borne): boolean {
    console.log(
      "Impossible de terminer la session : " +
        borne.getSessionEnCours()?.getSessionId() +
        ". La borne est déjà libre. borne : " +
        borne.getId(),
    );
    return false;
  }
}

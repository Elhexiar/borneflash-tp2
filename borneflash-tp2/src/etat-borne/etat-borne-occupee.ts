import { Borne } from "../domaine/borne.ts";
import type { EtatBorne } from "./etat-borne.ts";
import { BorneEtatLibre } from "./etat-borne-libre.ts";
import type { SessionRecharge } from "../domaine/session-recharge.ts";

export class BorneEtatOccupee implements EtatBorne {
  demarrerSession(borne: Borne, session: SessionRecharge): boolean {
    console.log(
      "Impossible de démarrer la session : " +
        session.getSessionId() +
        ". La borne est déjà occupée. borne : " +
        borne.getId() +
        " avec la session : " +
        borne.getSessionEnCours()?.getSessionId(),
    );
    return false;
  }

  terminerSession(borne: Borne): boolean {
    console.log(
      "Session : " +
        borne.getSessionEnCours()?.getSessionId() +
        " terminée avec succès. borne : " +
        borne.getId(),
    );
    borne.setEtat(new BorneEtatLibre());
    return true;
  }
}

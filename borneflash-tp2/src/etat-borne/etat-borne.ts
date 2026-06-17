import type { Borne } from "../domaine/borne.ts";
import type { SessionRecharge } from "../domaine/session-recharge.ts";

export interface EtatBorne {
  demarrerSession(borne: Borne, session: SessionRecharge): boolean;
  terminerSession(borne: Borne): boolean;
}

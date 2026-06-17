import type { SessionRecharge } from "../domaine/session-recharge.ts";

export interface SessionRepository {
  enregistrer(s: SessionRecharge): void;
  tousParBorne(idBorne: string): SessionRecharge[];
}

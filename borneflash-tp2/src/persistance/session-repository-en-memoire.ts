import type { SessionRepository } from "./session-repository.ts";
import type { SessionRecharge } from "../domaine/session-recharge.ts";

export class SessionRepositoryEnMemoire implements SessionRepository {
  private sessions: SessionRecharge[] = [];

  enregistrer(s: SessionRecharge): void {
    this.sessions.push(s);
  }

  tousParBorne(idBorne: string): SessionRecharge[] {
    return this.sessions.filter((s) => s.getIdBorne() === idBorne);
  }
}

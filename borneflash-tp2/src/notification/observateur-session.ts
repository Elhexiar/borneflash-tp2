import type { SessionRecharge } from "../domaine/session-recharge.ts";

export interface ObservateurSession {
  surSessionTerminee(s: SessionRecharge): void;
}

import { SessionRecharge } from "./domaine/session-recharge.ts";
import { SessionRepositoryEnMemoire } from "./persistance/session-repository-en-memoire.ts";
import { TarifAuKwh, TarifForfait } from "./tarification/index.ts";
import { Borne } from "./domaine/borne.ts";

const borne = new Borne("00-00-0000");

const sessionKwh = new SessionRecharge(
  "session-kwh",
  borne,
  30,
  0.2,
  new TarifAuKwh(0.25),
);

const sessionForfait = new SessionRecharge(
  "session-forfait",
  borne,
  30,
  0.5,
  new TarifForfait(5),
);

borne.demarrerSession(sessionKwh);
borne.demarrerSession(sessionForfait);

borne.terminerSession();
borne.demarrerSession(sessionForfait);

# Application BorneFlash

## Description 

L'application BorneFlash permet de calculer une session de recharge via des bornes mises en place par le client. 
Elle permet en outre de différencier les tarifs selon différentes modalités : forfait, tarif standard, tarif différencié...

## Le model SessionRecharge

La classe principale de l'application, elle définit une session de recharge en prenant en compte la borne de recharge utilisée, l'énergie consommée, le tarif choisi et l'heure de début de la session. 

Le tarif dépend lui d'une interface `ITarifStrategy` qui permet d'appliquer les différents tarifs sans toucher à la classe `SessionRecharge`. La seule méthode dont se sert la classe est celle du calcul du coût. 

## Le model BorneRecharge

La classe `BorneRecharge` permet d'identifier chaque borne de recharge et de gérer son cycle de vie via un état typé par l'enum `StateEnum` : `Libre`, `Occupee`, `HorsService`. L'état initial est toujours `Libre`.

- `estLibre()` : retourne `true` si la borne est disponible
- `demarrer()` : passe la borne à `Occupee` si elle est libre, sinon lance une erreur
- `terminer()` : repasse la borne à `Libre` si elle est occupée, sinon lance une erreur
- `getState()` : expose l'état courant de la borne

## Repositories

`ISessionRepository` est le contrat que toute implémentation de stockage doit respecter. Ici on simule une base de données / repository via `SessionRepositoryEnMémoire` qui utilise les méthodes de l'interface et stock les données dans un tableau. On le testera dans `index.ts` en l'initialisant `const repo = new SessionRepositoryEnMemoire()`

## TarifStrategy 

Ici on retrouve l'interface permettant au modèle d'appliquer l'une ou l'autre des stratégies tarifaires. Puis chaque stratégie est développé avec sa propre logique : 

- `ConcreteTarifForfait` : la stratégie pour un client payant au forfait.
- `ConcreteTarifAuKwh` : la stratégie de tarification standard.
- `ConcreteDoubleTarifAuKwh` : la stratégie avec un tarif diurne et un tarif nocturne. 

## Observer

On a implémenté un Observateur qui est un design pattern permettant de notifier des objets lors du changement d'état d'un autre objet. Ici lorsqu'une session de recharge se termine via sa méthode `terminer()`, c'est notifié aux observateurs qui se sont abonnés via `abonner()` : 

- `JournalConsole`
- `RecuEmail`
- `MiseAJourTableauDeBord`

Ajouter un nouvel observateur ne nécessite aucune modification de SessionRecharge

## Index.ts

Ici l'on retrouvera les jeux de données permettant de vérifier que l'application fonctionne correctement. 

## Les principes SOLID illustrés

- **Single Responsability** : chaque classe a une seule responsabilité. SessionRecharge représente une session et délègue le calcul. Chaque stratégie encapsule une seule règle tarifaire. Le repo stocke et retrouve des sessions, sans logique métier.
- **Open Closed** : ajouter ConcreteDoubleTarifAuKwh n'a nécessité aucune modification des stratégies existantes ni de ITarifStrategy. On a étendu le comportement en créant un nouveau fichier, sans toucher au code fonctionnel.
- **Liskov Substition** : toute stratégie implémentant ITarifStrategy peut remplacer une autre dans SessionRecharge sans que rien ne casse. Même chose pour les implémentations de ISessionRepository.
- **Interface Segregation** : ITarifStrategy n'expose qu'une seule méthode (calculerCout). Aucune stratégie n'est forcée d'implémenter des méthodes dont elle n'a pas besoin.
- **Dependecy Inversion** : SessionRecharge dépend de ITarifStrategy, pas des stratégies concrètes. index.ts dépend de ISessionRepository, pas de SessionRepositoryEnMemoire. On peut swapper n'importe quelle implémentation sans toucher au code client. 
# Mission: Cadrer un agent GitHub Copilot par sa configuration

## Why
Un collègue de Nicolas a fait tourner un audit Green IT avec Copilot comme un vrai script : même coût à chaque session, même rapport, même structure. Nicolas veut comprendre les fichiers de configuration (hors primitives) qui rendent ça possible, puis transmettre la recette à son équipe, qui travaille surtout sur Azure DevOps.

## Success looks like
- L'audit Green IT tourne en local et dans un pipeline Azure DevOps avec le Copilot CLI en mode non interactif, avec un cadre fixe (modèle, effort de réflexion, outils autorisés, format de sortie).
- Deux exécutions de l'audit donnent un rapport de même structure et un coût du même ordre.
- Nicolas sait expliquer à son équipe quel fichier ou quel flag pilote quel levier, et dans quel ordre ils s'appliquent.
- L'équipe sait refaire la recette pour ses propres tâches, au-delà de l'audit.

## Constraints
- Équipe sur Azure DevOps ; GitHub Actions seulement plus tard. Doit marcher en local d'abord.
- Outils utilisés dans l'équipe : Copilot CLI, VS Code, Copilot App. Rester transverse, ne pas s'enfermer dans les réglages VS Code.
- Le collègue qui a fait la démo est absent : on reconstruit la recette à partir des docs officielles.

## Out of scope
- Les primitives (instructions, prompts, agents, skills), déjà maîtrisées.
- Les hooks, déjà vus avec l'équipe (on peut s'y référer sans les réenseigner).
- Les réglages propres à VS Code.

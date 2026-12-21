# Mission: Rendre GitHub Copilot prévisible pour industrialiser un process

## Why
Copilot improvise très bien, mais un process industrialisé demande l'inverse : la même chose, de la même façon, à chaque exécution. Nicolas veut maîtriser les fichiers de configuration et les options du CLI (hors primitives) qui rendent Copilot prévisible, puis transmettre la recette à son équipe, qui travaille surtout sur Azure DevOps. L'idée est née d'un collègue qui faisait tourner un audit Green IT comme un script ; cet audit reste un exemple parmi d'autres.

## Success looks like
- Une tâche récurrente tourne en local et dans un pipeline Azure DevOps avec le Copilot CLI en mode non interactif, dans un cadre fixe (modèle, effort de réflexion, outils autorisés, format de sortie).
- Deux exécutions donnent une sortie de même structure et un coût du même ordre.
- Nicolas sait expliquer à son équipe quel fichier ou quel flag pilote quel levier, et dans quel ordre ils s'appliquent.
- L'équipe sait appliquer la recette à ses propres tâches.

## Constraints
- Équipe sur Azure DevOps ; GitHub Actions seulement plus tard. Doit marcher en local d'abord.
- Outils utilisés dans l'équipe : Copilot CLI, VS Code, Copilot App. Rester transverse, ne pas s'enfermer dans les réglages VS Code.
- Pas de code avec le SDK Copilot : uniquement des fichiers de configuration et des options en ligne de commande.
- Le tuto est public (GitHub Pages) : leçons génériques, sans contexte propre à une entreprise.

## Out of scope
- Les primitives (instructions, prompts, agents, skills), déjà maîtrisées.
- Les hooks, déjà vus avec l'équipe (on peut s'y référer sans les réenseigner).
- Les réglages propres à VS Code.
- Le SDK Copilot.

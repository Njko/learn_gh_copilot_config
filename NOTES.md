# Notes

- Nicolas apprend en partie à la voix : garder les leçons courtes, une idée par leçon.
- Il a déjà des cheat sheets Copilot (CLI, primitives) au format sombre, dense, imprimable : les fiches de référence suivent ce style.
- Langue : français pour tout le contenu.
- Leçons génériques : une tâche récurrente qu'on industrialise. L'audit Green IT n'est qu'un exemple parmi d'autres (revue, rapport…), jamais le sujet.
- Ne jamais mentionner le SDK Copilot dans les leçons : le public ne le connaît pas, ça embrouille.
- Ton des introductions : accrocheur, centré sur « rendre Copilot prévisible ».

## Règles des quiz (demandées par Nicolas)
- Toutes les réponses d'une question ont à peu près la même longueur, la bonne comprise : jamais de réponse plus détaillée que les autres.
- Réponses courtes : quelques mots, pas de phrases longues. L'explication va dans le retour affiché après le clic, pas dans la réponse.
- La position de la bonne réponse ne doit rien révéler : `assets/quiz.js` mélange les réponses à chaque chargement, et dans le HTML on varie aussi la position d'une question à l'autre.

## Plan prévisionnel (5 leçons, ajustable)
1. Les couches de config du CLI : `settings.json` utilisateur / dépôt / local, `model`, `effortLevel`, ordre de priorité.
2. Le mode non interactif et les outils : `-p`, `-s`, `--available-tools`, `--allow-tool`, `--deny-tool`.
3. Une sortie identique à chaque fois : format imposé, `--share`, mesurer le coût avec `--usage-output-file` (tokens et crédits), limites du déterminisme.
4. Les serveurs MCP partagés : `mcp-config.json`, désactiver ce qui n'est pas utile.
5. Passer en pipeline Azure DevOps, et ouverture vers `gh aw` pour GitHub Actions.

## Vérifications
- Tester les commandes citées avec le vrai CLI (`copilot help`, et modèle simulé via `COPILOT_PROVIDER_BASE_URL`) avant de publier. Leçons 2 à 5 vérifiées avec la version 1.0.129. Pas d'Azure DevOps disponible : le pipeline a été rejoué localement, reste à valider sur un vrai agent.

## Git
- Pousser toutes les modifications directement sur `main`, sans branche, tant que Nicolas ne demande pas autre chose.
- Chaque nouvelle leçon ou fiche doit être ajoutée au sommaire `index.html` (page d'accueil GitHub Pages).

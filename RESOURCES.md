# Ressources : configuration de GitHub Copilot (hors primitives)

## Knowledge

- [Doc GitHub : Copilot CLI configuration directory](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-config-dir-reference)
  Référence du dossier `~/.copilot` : `settings.json`, `mcp-config.json`, `permissions-config.json`, clés `model` et `effortLevel`, ordre de priorité utilisateur / dépôt / local / variables / flags. Use for : où poser chaque réglage, et qui gagne.
- [Doc GitHub : Copilot CLI programmatic reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-programmatic-reference)
  Options du mode non interactif (`-p`, `-s`, `--allow-tool`, `--deny-tool`, `--allow-url`, `--share`) et variables d'environnement (`COPILOT_MODEL`, `COPILOT_HOME`). Use for : lancer l'audit en script ou en pipeline.
- [Doc GitHub : Allowing tools](https://docs.github.com/en/copilot/how-tos/copilot-cli/use-copilot-cli/allowing-tools)
  Syntaxe des filtres d'outils, `--available-tools` vs `--allow-tool`, règle « deny gagne toujours ». Use for : restreindre ce que l'agent peut faire.
- [Doc GitHub : Copilot CLI command reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference)
  Liste complète des flags, dont `--model`, `--max-autopilot-continues`, `--disable-builtin-mcps`. Use for : borner le nombre de tours en autopilot.
- [GitHub Agentic Workflows : référence du frontmatter](https://github.github.com/gh-aw/reference/frontmatter/)
  En-tête YAML des workflows `gh aw` : `engine`, `max-turns`, `tools`, `safe-outputs`, `max-ai-credits`. Use for : la version GitHub Actions de la recette, plus tard.
- [GitHub Agentic Workflows : Safe Outputs](https://github.github.com/gh-aw/reference/safe-outputs/)
  Agent en lecture seule, actions d'écriture validées par un job séparé. Use for : sortie structurée et contrôlée.

## Wisdom (Communities)

- [GitHub Community : discussions Copilot](https://github.com/orgs/community/discussions/categories/copilot-conversations)
  Forum officiel modéré par GitHub. Use for : confronter la recette à d'autres praticiens.
- [Dépôt github/copilot-cli (issues)](https://github.com/github/copilot-cli/issues)
  Suivi public du CLI, réponses de l'équipe produit. Use for : comportements inattendus, limites connues.

## Gaps

- Aucune source officielle ne promet un coût en tokens identique d'une exécution à l'autre : les modèles restent non déterministes. À vérifier : ce que le collègue mesurait exactement.
- Ce que lit la Copilot App en matière de configuration n'est pas encore documenté ici.

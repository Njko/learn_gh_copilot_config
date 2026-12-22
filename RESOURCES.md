# Ressources : configuration de GitHub Copilot (hors primitives)

## Knowledge

- [Doc GitHub : Copilot CLI configuration directory](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-config-dir-reference)
  Référence du dossier `~/.copilot` : `settings.json`, `mcp-config.json`, `permissions-config.json`, clés `model` et `effortLevel`, ordre de priorité utilisateur / dépôt / local / variables / flags. Use for : où poser chaque réglage, et qui gagne.
- [Doc GitHub : Copilot CLI programmatic reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-programmatic-reference)
  Options du mode non interactif (`-p`, `-s`, `--allow-tool`, `--deny-tool`, `--allow-url`, `--share`, `--output-format`, `@fichier`) et variables d'environnement (`COPILOT_MODEL`, `COPILOT_HOME`). Use for : lancer l'audit en script ou en pipeline.
- [Doc GitHub : Installing GitHub Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/install-copilot-cli)
  Installation (`npm install -g @github/copilot`, Node.js 22+) et authentification par jeton (`COPILOT_GITHUB_TOKEN`, `GH_TOKEN`, `GITHUB_TOKEN`). Use for : préparer un agent de build.
- [Doc GitHub : Allowing tools](https://docs.github.com/en/copilot/how-tos/copilot-cli/use-copilot-cli/allowing-tools)
  Syntaxe des filtres d'outils, `--available-tools` vs `--allow-tool`, règle « deny gagne toujours ». Use for : restreindre ce que l'agent peut faire.
- [Doc GitHub : Setting an AI credit session limit](https://docs.github.com/en/copilot/how-tos/copilot-cli/use-copilot-cli/set-session-limit)
  Plafond souple de dépense par session, `--max-ai-credits` et `/limits`. Use for : borner le coût d'une exécution.
- [Doc GitHub : Copilot CLI command reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference)
  Liste complète des flags, dont `--model`, `--max-autopilot-continues`, `--disable-builtin-mcps`. Use for : borner le nombre de tours en autopilot.
- [Doc GitHub : Adding MCP servers for Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-mcp-servers)
  Fichiers MCP utilisateur et dépôt, approbation du dossier, variables `${NOM}`. Use for : partager des serveurs sans secret.
- [Doc VS Code : MCP configuration reference](https://code.visualstudio.com/docs/agents/reference/mcp-configuration)
  Différences entre `.vscode/mcp.json` et `.mcp.json`. Use for : passer du format VS Code au format commun.
- [Doc VS Code : Migrate Copilot customizations](https://code.visualstudio.com/docs/agent-customization/migrate-customizations)
  Ce que VS Code, le CLI et l'app GitHub Copilot partagent : fichiers de personnalisation communs, MCP migré vers `~/.copilot/mcp-config.json`. Use for : ce qui est vraiment transverse aux trois outils.
- [Doc GitHub : configuration de l'app GitHub Copilot par dépôt](https://docs.github.com/en/enterprise-cloud@latest/copilot/reference/github-copilot-app-reference/repository-configuration)
  Fichier `.github/github-app.yml` propre à l'app. Use for : les réglages que l'app ne lit pas dans `~/.copilot`.
- [Atelier Microsoft : Copilot CLI dans Azure Pipelines](https://microsoftlearning.github.io/mslearn-devops/Instructions/agentic/integrate-copilot-cli-ado-security-analysis.html)
  Revue de sécurité de bout en bout : version fixée, jeton secret, sortie contrôlée, mode indicatif puis bloquant. Use for : aller plus loin que la leçon 5.
- [Doc Microsoft : variables secrètes](https://learn.microsoft.com/azure/devops/pipelines/process/set-secret-variables) et [planification](https://learn.microsoft.com/azure/devops/pipelines/process/scheduled-triggers)
  Use for : transmettre le jeton au script, lancer le pipeline à heure fixe.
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
- Rien d'officiel ne dit quelles clés de `~/.copilot/settings.json` l'app GitHub Copilot respecte. Un ticket public signale qu'elle ignore au moins `askUser`.

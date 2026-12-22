#!/usr/bin/env bash
# La même tâche, en local et dans le pipeline. À lancer depuis la racine du dépôt :
#   bash copilot/tache.sh
set -euo pipefail

mkdir -p sortie

# Un prompt fixe, un cadre fixe.
copilot -p "Analyse le dépôt et remplis @docs/modele-rapport.md. \
Garde les titres tels quels. N'écris rien avant ni après le rapport." \
  --model=claude-sonnet-4.5 --effort=low \
  --available-tools='view,grep,glob' \
  --disable-builtin-mcps --no-custom-instructions --no-ask-user \
  --max-ai-credits=60 \
  --usage-output-file=sortie/usage.json \
  -s > sortie/rapport.md

# Échoue si les titres du rapport ne sont pas ceux du modèle.
diff <(grep '^#' docs/modele-rapport.md) <(grep '^#' sortie/rapport.md)

echo "Rapport conforme au modèle : sortie/rapport.md"

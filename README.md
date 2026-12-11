# OPSEC de la Team

Site GitHub Pages qui affiche le niveau d'OPSEC de chaque membre de la Team, avec un graphique jour par jour.

- **Données :** `data.json` (membres + historique).
- **Mode admin :** bouton « Connexion admin » → coller un jeton GitHub *fine-grained* limité à ce dépôt, permission **Contents : Read and write**. Le jeton reste dans le navigateur.
- **Graphique :** la GitHub Action `Point du jour OPSEC` ajoute un point chaque nuit ; chaque modification admin met à jour le point du jour.

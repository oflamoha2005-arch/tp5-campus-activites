# Fiche de tests

| # | Essai | Observation attendue | Résultat |
| - | ----- | -------------------- | -------- |
| 1 | Ouvrir `/activites` sans filtre | Les six activités apparaissent | OK — 6 activités |
| 2 | `/activites?categorie=atelier` | Trois ateliers | OK — Atelier Expo, Initiation Git, UX mobile |
| 3 | `/activites?disponibles=1` | Cinq activités non complètes | OK — Initiation Git exclue |
| 4 | `/activites?categorie=atelier&disponibles=1` | Deux ateliers | OK — Atelier Expo et UX mobile |
| 5 | Même filtre, paramètres dans l'ordre inverse | Même résultat | OK — a1, a5 |
| 6 | `/activites?categorie=zzz` | Liste vide + message clair | OK — « Aucune activité pour la catégorie « zzz » » |
| 7 | Détail `/activites/a1` | Atelier Expo, 3 places restantes | OK |
| 8 | Détail `/activites/a2` | Initiation Git, statut Complet | OK |
| 9 | Détail `/activites/inconnu` | « Activité introuvable » | OK — aucune exception |
| 10 | Retour après navigation depuis la liste | Retour à la liste précédente | OK |
| 11 | Retour depuis un accès direct à une fiche | Redirection vers `/activites` | OK — `router.canGoBack()` puis `router.replace` |
| 12 | Accueil | 6 activités, 1 complète, 5 avec des places, 40 places restantes | OK — chiffres calculés |
| 13 | Écran étroit | Le titre et la catégorie ne dépassent pas la carte | OK — `numberOfLines={1}` et largeur flexible |

Aucun problème connu.

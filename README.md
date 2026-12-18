# TP5 — CampusActivités (Expo Router)

Application React Native / Expo Router réalisée dans le cadre du TP5 autonome
« Parcours à plusieurs routes » — Module IAIL S5, FSA Ouarzazate.

Auteur : **Mohamed Oufella**

## Ce que fait l'application

- Trois onglets : **Accueil**, **Activités**, **Infos**.
- L'accueil affiche des chiffres calculés à partir du tableau des activités
  (6 activités, 1 complète, 5 avec des places, 40 places restantes) et deux accès
  vers la liste : « Toutes les activités » et « Ateliers disponibles ».
- La liste utilise une carte réutilisable (`CarteActivite`) dans une `FlatList`
  avec un identifiant stable (`id`).
- La page `/activites` accepte deux paramètres facultatifs :
  `categorie=atelier` et `disponibles=1`, séparément ou ensemble.
- La fiche `/activites/[id]` affiche le détail d'une activité ; un identifiant
  inconnu affiche « Activité introuvable » sans arrêter l'application.
- Les données sont locales : aucune API, aucune base de données, aucune
  authentification, aucune bibliothèque de navigation supplémentaire.

## Structure des routes

```
src/
  app/
    _layout.tsx              Stack racine (onglets + fiche détail)
    (tabs)/
      _layout.tsx            Tabs : Accueil / Activités / Infos
      index.tsx              /                (Accueil)
      activites.tsx          /activites       (liste + filtres d'URL)
      infos.tsx              /infos
    activites/
      [id].tsx               /activites/:id   (détail dynamique)
  components/
    CarteActivite.tsx        carte réutilisable
  data/
    activites.ts             type Activite + tableau activites
  utils/
    activites.ts             filtres, statistiques, recherche par id
  constants/
    couleurs.ts              palette et espacements
```

## Lancer le projet

```bash
npm install
npx expo start
```

Puis scanner le QR code avec **Expo Go** (Android) ou l'appareil photo (iOS).
Pour tester directement une URL dans le navigateur : `npx expo start --web`.

## Routes vérifiées

| URL | Résultat attendu | Résultat obtenu |
| --- | --- | --- |
| `/activites` | 6 activités | 6 |
| `/activites?categorie=atelier` | 3 ateliers | 3 (a1, a2, a5) |
| `/activites?disponibles=1` | 5 activités avec des places | 5 |
| `/activites?categorie=atelier&disponibles=1` | 2 ateliers disponibles | 2 (a1, a5) |

Cas de détail :

| URL | Résultat |
| --- | --- |
| `/activites/a1` | Atelier Expo — 3 places restantes |
| `/activites/a2` | Initiation Git — Complet |
| `/activites/inconnu` | « Activité introuvable » |

Autres cas : une catégorie inconnue (`?categorie=zzz`) donne une liste vide avec
un message explicite ; l'ordre des paramètres ne change pas le résultat ; une
fiche ouverte directement (sans historique) renvoie vers `/activites` au Retour.

## Règles métier

- Une activité est **complète** quand `capacite - inscrits === 0`.
- Les places restantes ne sont jamais négatives.
- Les statistiques sont calculées à partir du tableau (`calculerStatistiques`),
  jamais écrites en dur.
- Les filtres travaillent sur une copie : le tableau `activites` n'est jamais
  modifié.

Voir `docs/TESTS.md` (fiche de tests) et `docs/QUESTIONS.md` (réponses aux
questions de réflexion).

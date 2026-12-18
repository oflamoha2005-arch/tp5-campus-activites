# Questions de reflexion

**1. Quelle difference entre un identifiant place dans [id] et un parametre
categorie=atelier ?**

Un identifiant dans `[id]` fait partie de la route elle-meme : `/activites/a1`
designe une seule activite, et il faut un fichier `[id].tsx` pour la traiter.
Un parametre de recherche, comme `?categorie=atelier`, ne change pas la route :
c'est toujours la page `/activites` qui s'affiche, mais la liste est filtree.
L'identifiant sert a choisir une fiche, le parametre sert a filtrer une liste.

**2. Pourquoi le detail d'une activite n'est-il pas un quatrieme onglet ?**

Un onglet est un point d'entree permanent et independant. Le detail depend
toujours d'une activite choisie dans la liste : il est empile par-dessus les
onglets avec un Stack, ce qui permet le Retour vers la liste. Quatre onglets
donneraient une fiche vide sans identifiant et perdraient le retour.

**3. Dans quel cas utiliser router.replace() plutot que router.back() ?**

`router.back()` revient a l'ecran precedent, il faut donc un historique.
`router.replace()` remplace l'ecran courant par un autre : on l'utilise quand il
n'y a rien a retrouver, par exemple quand une fiche est ouverte directement par
un lien et que le Retour doit aller vers la liste des activites.

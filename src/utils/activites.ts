import { activites, Activite } from '@/data/activites';

/** Places restantes d'une activité (jamais négatif). */
export function placesRestantes(activite: Activite): number {
  return Math.max(0, activite.capacite - activite.inscrits);
}

/** Une activité est complète quand il ne reste aucune place. */
export function estComplete(activite: Activite): boolean {
  return placesRestantes(activite) === 0;
}

export type Filtres = {
  categorie?: string;
  disponibles?: string;
};

/**
 * Filtre une copie du tableau, sans jamais modifier la liste d'origine.
 * Les deux critères sont indépendants : l'ordre des paramètres dans l'URL
 * ne change donc pas le résultat.
 */
export function filtrerActivites(liste: Activite[], filtres: Filtres): Activite[] {
  const categorie = filtres.categorie?.trim().toLowerCase();
  const seulementDisponibles = filtres.disponibles === '1';

  return liste.filter((activite) => {
    if (categorie && activite.categorie !== categorie) {
      return false;
    }
    if (seulementDisponibles && estComplete(activite)) {
      return false;
    }
    return true;
  });
}

export type Statistiques = {
  total: number;
  completes: number;
  disponibles: number;
  placesRestantes: number;
};

/** Statistiques calculées à partir du tableau, jamais écrites en dur. */
export function calculerStatistiques(liste: Activite[]): Statistiques {
  return {
    total: liste.length,
    completes: liste.filter(estComplete).length,
    disponibles: liste.filter((activite) => !estComplete(activite)).length,
    placesRestantes: liste.reduce((total, activite) => total + placesRestantes(activite), 0),
  };
}

/** Retrouve une activité par son identifiant, ou undefined si l'identifiant est inconnu. */
export function trouverActivite(
  id: string | undefined,
  liste: Activite[] = activites
): Activite | undefined {
  if (!id) {
    return undefined;
  }
  return liste.find((activite) => activite.id === id);
}

/** Texte des places restantes pour l'affichage. */
export function libellePlaces(activite: Activite): string {
  const restantes = placesRestantes(activite);
  if (restantes === 0) {
    return 'Aucune place restante';
  }
  return restantes === 1 ? '1 place restante' : `${restantes} places restantes`;
}

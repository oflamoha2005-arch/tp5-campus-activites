/**
 * Données locales du TP5 CampusActivités.
 * Ce tableau n'est jamais modifié par les écrans : les filtres travaillent sur une copie.
 */

export type Categorie = 'atelier' | 'conference' | 'visite' | 'forum';

export type Activite = {
  id: string;
  titre: string;
  categorie: Categorie;
  lieu: string;
  description: string;
  capacite: number;
  inscrits: number;
};

/** Libellé affichable pour chaque catégorie (la valeur brute sert aux filtres d'URL). */
export const LIBELLES_CATEGORIE: Record<Categorie, string> = {
  atelier: 'Atelier',
  conference: 'Conférence',
  visite: 'Visite',
  forum: 'Forum',
};

export const activites: Activite[] = [
  {
    id: 'a1',
    titre: 'Atelier Expo',
    categorie: 'atelier',
    lieu: 'Salle informatique A',
    description:
      "Créer une première application avec Expo et l'ouvrir sur son téléphone avec Expo Go.",
    capacite: 12,
    inscrits: 9,
  },
  {
    id: 'a2',
    titre: 'Initiation Git',
    categorie: 'atelier',
    lieu: 'Salle informatique B',
    description:
      'Premiers commits, branches et travail à plusieurs sur un même dépôt GitHub.',
    capacite: 18,
    inscrits: 18,
  },
  {
    id: 'a3',
    titre: 'Conférence IA',
    categorie: 'conference',
    lieu: 'Amphithéâtre principal',
    description:
      "Où en est l'intelligence artificielle aujourd'hui, et ce qu'elle change pour les étudiants.",
    capacite: 60,
    inscrits: 45,
  },
  {
    id: 'a4',
    titre: 'Visite laboratoire',
    categorie: 'visite',
    lieu: 'Laboratoire de physique',
    description: 'Visite guidée des salles de TP et des équipements du département.',
    capacite: 15,
    inscrits: 12,
  },
  {
    id: 'a5',
    titre: 'UX mobile',
    categorie: 'atelier',
    lieu: 'Salle de projet',
    description:
      'Concevoir des écrans lisibles : espacements, contrastes et parcours utilisateur.',
    capacite: 20,
    inscrits: 11,
  },
  {
    id: 'a6',
    titre: 'Forum stages',
    categorie: 'forum',
    lieu: 'Hall principal',
    description: 'Rencontrer les entreprises partenaires et déposer son CV.',
    capacite: 80,
    inscrits: 70,
  },
];

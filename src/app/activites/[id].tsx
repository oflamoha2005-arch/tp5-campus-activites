import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { couleurs, espacements } from '@/constants/couleurs';
import { LIBELLES_CATEGORIE } from '@/data/activites';
import { estComplete, libellePlaces, placesRestantes, trouverActivite } from '@/utils/activites';

function Ligne({ libelle, valeur }: { libelle: string; valeur: string }) {
  return (
    <View style={styles.ligne}>
      <Text style={styles.ligneLibelle}>{libelle}</Text>
      <Text style={styles.ligneValeur}>{valeur}</Text>
    </View>
  );
}

/**
 * Détail dynamique : /activites/[id].
 * - identifiant connu : fiche complète
 * - identifiant inconnu : message clair, aucune exception
 * - fiche ouverte directement (sans historique) : Retour renvoie vers la liste
 */
export default function DetailActiviteScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ id?: string }>();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const activite = trouverActivite(id);

  const retour = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/activites');
    }
  };

  if (!activite) {
    return (
      <SafeAreaView style={styles.ecran} edges={['top', 'left', 'right']}>
        <View style={styles.entete}>
          <Pressable accessibilityRole="button" onPress={retour} style={styles.retour}>
            <Text style={styles.retourTexte}>← Retour</Text>
          </Pressable>
        </View>
        <View style={styles.contenu}>
          <Text style={styles.titre}>Activité introuvable</Text>
          <Text style={styles.texte}>
            Aucune activité ne correspond à l'identifiant « {id ?? ''} ». Reviens à la liste pour
            choisir une activité.
          </Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.replace('/activites')}
            style={styles.bouton}>
            <Text style={styles.boutonTexte}>Voir la liste des activités</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const complete = estComplete(activite);

  return (
    <SafeAreaView style={styles.ecran} edges={['top', 'left', 'right']}>
      <View style={styles.entete}>
        <Pressable accessibilityRole="button" onPress={retour} style={styles.retour}>
          <Text style={styles.retourTexte}>← Retour</Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.contenu}>
        <Text style={styles.categorie}>{LIBELLES_CATEGORIE[activite.categorie]}</Text>
        <Text style={styles.titre}>{activite.titre}</Text>

        <View style={[styles.statut, complete ? styles.statutComplet : styles.statutDisponible]}>
          <Text
            style={[
              styles.statutTexte,
              complete ? styles.statutTexteComplet : styles.statutTexteDisponible,
            ]}>
            {complete ? 'Complet' : libellePlaces(activite)}
          </Text>
        </View>

        <Text style={styles.texte}>{activite.description}</Text>

        <View style={styles.carte}>
          <Ligne libelle="Lieu" valeur={activite.lieu} />
          <Ligne libelle="Capacité" valeur={`${activite.capacite} places`} />
          <Ligne libelle="Inscrits" valeur={`${activite.inscrits}`} />
          <Ligne libelle="Places restantes" valeur={`${placesRestantes(activite)}`} />
          <Ligne libelle="Identifiant" valeur={activite.id} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  ecran: {
    flex: 1,
    backgroundColor: couleurs.fond,
  },
  entete: {
    paddingHorizontal: espacements.grand,
    paddingVertical: espacements.petit,
  },
  retour: {
    alignSelf: 'flex-start',
    paddingVertical: 8,
    paddingHorizontal: espacements.moyen,
    borderRadius: 999,
    backgroundColor: couleurs.carte,
    borderWidth: 1,
    borderColor: couleurs.bordure,
  },
  retourTexte: {
    fontSize: 15,
    fontWeight: '700',
    color: couleurs.primaire,
  },
  contenu: {
    padding: espacements.grand,
    gap: espacements.moyen,
    paddingBottom: espacements.tresGrand,
  },
  categorie: {
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    color: couleurs.texteSecondaire,
  },
  titre: {
    fontSize: 26,
    fontWeight: '800',
    color: couleurs.texte,
  },
  statut: {
    alignSelf: 'flex-start',
    paddingHorizontal: espacements.moyen,
    paddingVertical: 6,
    borderRadius: 999,
  },
  statutDisponible: {
    backgroundColor: couleurs.disponibleFond,
  },
  statutComplet: {
    backgroundColor: couleurs.completFond,
  },
  statutTexte: {
    fontSize: 14,
    fontWeight: '700',
  },
  statutTexteDisponible: {
    color: couleurs.disponibleTexte,
  },
  statutTexteComplet: {
    color: couleurs.completTexte,
  },
  texte: {
    fontSize: 15,
    lineHeight: 22,
    color: couleurs.texte,
  },
  carte: {
    backgroundColor: couleurs.carte,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: couleurs.bordure,
    paddingHorizontal: espacements.grand,
    paddingVertical: espacements.petit,
  },
  ligne: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: espacements.moyen,
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: couleurs.bordure,
  },
  ligneLibelle: {
    fontSize: 14,
    color: couleurs.texteSecondaire,
  },
  ligneValeur: {
    fontSize: 14,
    fontWeight: '600',
    color: couleurs.texte,
    flexShrink: 1,
    textAlign: 'right',
  },
  bouton: {
    backgroundColor: couleurs.primaire,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  boutonTexte: {
    color: couleurs.primaireTexte,
    fontSize: 16,
    fontWeight: '700',
  },
});

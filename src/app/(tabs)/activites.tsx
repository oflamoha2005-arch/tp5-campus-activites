import { useLocalSearchParams, useRouter } from 'expo-router';
import { useMemo } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

import CarteActivite from '@/components/CarteActivite';
import { couleurs, espacements } from '@/constants/couleurs';
import { activites } from '@/data/activites';
import { filtrerActivites } from '@/utils/activites';

function lireParametre(valeur: string | string[] | undefined): string | undefined {
  if (Array.isArray(valeur)) {
    return valeur[0];
  }
  return valeur;
}

/** Onglet Activités : liste filtrée par les paramètres de recherche de l'URL. */
export default function ActivitesScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ categorie?: string; disponibles?: string }>();

  const categorie = lireParametre(params.categorie);
  const disponibles = lireParametre(params.disponibles);

  // Le tableau d'origine n'est pas modifié : filtrerActivites renvoie une copie filtrée.
  const liste = useMemo(
    () => filtrerActivites(activites, { categorie, disponibles }),
    [categorie, disponibles]
  );

  const filtreActif = Boolean(categorie) || disponibles === '1';

  const messageVide = categorie
    ? `Aucune activité pour la catégorie « ${categorie} ».`
    : disponibles === '1'
      ? 'Aucune activité disponible : toutes les activités sont complètes.'
      : 'Aucune activité pour le moment.';

  return (
    <FlatList
      data={liste}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <CarteActivite activite={item} onPress={() => router.push(`/activites/${item.id}`)} />
      )}
      contentContainerStyle={styles.contenu}
      ItemSeparatorComponent={() => <View style={styles.separation} />}
      ListHeaderComponent={
        <View style={styles.entete}>
          <Text style={styles.compteur}>
            {liste.length} activité{liste.length > 1 ? 's' : ''}
          </Text>
          {filtreActif ? (
            <>
              <Text style={styles.filtres}>
                Filtres :{categorie ? ` catégorie = ${categorie}` : ''}
                {disponibles === '1' ? ' · disponibles seulement' : ''}
              </Text>
              <Pressable
                accessibilityRole="button"
                onPress={() => router.setParams({ categorie: undefined, disponibles: undefined })}
                style={({ pressed }) => [styles.effacer, pressed && styles.effacerPresse]}>
                <Text style={styles.effacerTexte}>Tout afficher</Text>
              </Pressable>
            </>
          ) : null}
        </View>
      }
      ListEmptyComponent={
        <View style={styles.vide}>
          <Text style={styles.videTitre}>Liste vide</Text>
          <Text style={styles.videTexte}>{messageVide}</Text>
        </View>
      }
    />
  );
}

const styles = StyleSheet.create({
  contenu: {
    padding: espacements.grand,
    backgroundColor: couleurs.fond,
    flexGrow: 1,
  },
  entete: {
    gap: 6,
    marginBottom: espacements.moyen,
  },
  compteur: {
    fontSize: 20,
    fontWeight: '700',
    color: couleurs.texte,
  },
  filtres: {
    fontSize: 14,
    color: couleurs.texteSecondaire,
  },
  effacer: {
    alignSelf: 'flex-start',
    paddingVertical: 6,
    paddingHorizontal: espacements.moyen,
    borderRadius: 999,
    backgroundColor: couleurs.carte,
    borderWidth: 1,
    borderColor: couleurs.bordure,
  },
  effacerPresse: {
    opacity: 0.8,
  },
  effacerTexte: {
    fontSize: 13,
    fontWeight: '600',
    color: couleurs.primaire,
  },
  separation: {
    height: espacements.moyen,
  },
  vide: {
    backgroundColor: couleurs.carte,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: couleurs.bordure,
    padding: espacements.grand,
    gap: 6,
  },
  videTitre: {
    fontSize: 16,
    fontWeight: '700',
    color: couleurs.texte,
  },
  videTexte: {
    fontSize: 14,
    color: couleurs.texteSecondaire,
  },
});

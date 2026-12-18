import { Pressable, StyleSheet, Text, View } from 'react-native';

import { couleurs, espacements } from '@/constants/couleurs';
import { Activite, LIBELLES_CATEGORIE } from '@/data/activites';
import { estComplete, libellePlaces } from '@/utils/activites';

type Props = {
  activite: Activite;
  onPress?: () => void;
};

/**
 * Carte réutilisable : titre, catégorie, places restantes et statut.
 * Utilisée par la liste des activités (FlatList).
 */
export default function CarteActivite({ activite, onPress }: Props) {
  const complete = estComplete(activite);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${activite.titre}, ${LIBELLES_CATEGORIE[activite.categorie]}, ${
        complete ? 'complet' : libellePlaces(activite)
      }`}
      onPress={onPress}
      style={({ pressed }) => [styles.carte, pressed && styles.cartePressee]}>
      <View style={styles.texte}>
        <Text style={styles.titre} numberOfLines={1} ellipsizeMode="tail">
          {activite.titre}
        </Text>
        <Text style={styles.categorie} numberOfLines={1} ellipsizeMode="tail">
          {LIBELLES_CATEGORIE[activite.categorie]}
        </Text>
        <Text style={styles.places}>{complete ? 'Aucune place restante' : libellePlaces(activite)}</Text>
      </View>

      <View style={[styles.statut, complete ? styles.statutComplet : styles.statutDisponible]}>
        <Text
          style={[
            styles.statutTexte,
            complete ? styles.statutTexteComplet : styles.statutTexteDisponible,
          ]}>
          {complete ? 'Complet' : 'Disponible'}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  carte: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: couleurs.carte,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: couleurs.bordure,
    padding: espacements.grand,
    gap: espacements.moyen,
  },
  cartePressee: {
    backgroundColor: '#EEF2FF',
  },
  texte: {
    flex: 1,
    minWidth: 0,
    gap: 2,
  },
  titre: {
    fontSize: 17,
    fontWeight: '600',
    color: couleurs.texte,
  },
  categorie: {
    fontSize: 14,
    color: couleurs.texteSecondaire,
  },
  places: {
    fontSize: 14,
    color: couleurs.texteSecondaire,
  },
  statut: {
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
    fontSize: 13,
    fontWeight: '700',
  },
  statutTexteDisponible: {
    color: couleurs.disponibleTexte,
  },
  statutTexteComplet: {
    color: couleurs.completTexte,
  },
});

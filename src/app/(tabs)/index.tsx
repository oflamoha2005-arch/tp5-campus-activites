import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { couleurs, espacements } from '@/constants/couleurs';
import { activites } from '@/data/activites';
import { calculerStatistiques } from '@/utils/activites';

type BoiteProps = {
  valeur: number;
  libelle: string;
};

function Boite({ valeur, libelle }: BoiteProps) {
  return (
    <View style={styles.boite} accessibilityLabel={`${valeur} ${libelle}`}>
      <Text style={styles.boiteValeur}>{valeur}</Text>
      <Text style={styles.boiteLibelle}>{libelle}</Text>
    </View>
  );
}

/** Onglet Accueil : chiffres calculés à partir du tableau + deux accès vers la liste. */
export default function AccueilScreen() {
  const router = useRouter();
  const stats = calculerStatistiques(activites);

  return (
    <ScrollView contentContainerStyle={styles.contenu}>
      <Text style={styles.titre}>CampusActivités</Text>
      <Text style={styles.sousTitre}>
        Programme du campus — Faculté des Sciences Appliquées de Ouarzazate
      </Text>

      <View style={styles.grille}>
        <Boite valeur={stats.total} libelle="activités" />
        <Boite valeur={stats.completes} libelle="complète" />
        <Boite valeur={stats.disponibles} libelle="avec des places" />
        <Boite valeur={stats.placesRestantes} libelle="places restantes" />
      </View>

      <Pressable
        accessibilityRole="button"
        onPress={() => router.push('/activites')}
        style={({ pressed }) => [styles.bouton, pressed && styles.boutonPresse]}>
        <Text style={styles.boutonTexte}>Toutes les activités</Text>
      </Pressable>

      <Pressable
        accessibilityRole="button"
        onPress={() =>
          router.push({ pathname: '/activites', params: { categorie: 'atelier', disponibles: '1' } })
        }
        style={({ pressed }) => [styles.boutonSecondaire, pressed && styles.boutonPresse]}>
        <Text style={styles.boutonSecondaireTexte}>Ateliers disponibles</Text>
      </Pressable>

      <Text style={styles.note}>
        Les chiffres sont calculés à partir du tableau des activités : ils changent tout seuls si les
        données changent.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  contenu: {
    padding: espacements.grand,
    gap: espacements.grand,
    backgroundColor: couleurs.fond,
    flexGrow: 1,
  },
  titre: {
    fontSize: 28,
    fontWeight: '800',
    color: couleurs.texte,
  },
  sousTitre: {
    fontSize: 15,
    color: couleurs.texteSecondaire,
    marginTop: -espacements.petit,
  },
  grille: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: espacements.moyen,
  },
  boite: {
    flexBasis: '46%',
    flexGrow: 1,
    backgroundColor: couleurs.carte,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: couleurs.bordure,
    padding: espacements.grand,
  },
  boiteValeur: {
    fontSize: 26,
    fontWeight: '800',
    color: couleurs.primaire,
  },
  boiteLibelle: {
    fontSize: 14,
    color: couleurs.texteSecondaire,
  },
  bouton: {
    backgroundColor: couleurs.primaire,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  boutonPresse: {
    opacity: 0.85,
  },
  boutonTexte: {
    color: couleurs.primaireTexte,
    fontSize: 16,
    fontWeight: '700',
  },
  boutonSecondaire: {
    backgroundColor: couleurs.carte,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: couleurs.primaire,
    paddingVertical: 14,
    alignItems: 'center',
  },
  boutonSecondaireTexte: {
    color: couleurs.primaire,
    fontSize: 16,
    fontWeight: '700',
  },
  note: {
    fontSize: 13,
    color: couleurs.texteSecondaire,
  },
});

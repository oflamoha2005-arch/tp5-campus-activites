import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { couleurs, espacements } from '@/constants/couleurs';

/** Onglet Infos : établissement, module et rappel sur les données locales. */
export default function InfosScreen() {
  return (
    <ScrollView contentContainerStyle={styles.contenu}>
      <View style={styles.carte}>
        <Text style={styles.libelle}>Établissement</Text>
        <Text style={styles.valeur}>Faculté des Sciences Appliquées — Ouarzazate</Text>
      </View>

      <View style={styles.carte}>
        <Text style={styles.libelle}>Module</Text>
        <Text style={styles.valeur}>IAIL S5 — Développement mobile avec React Native</Text>
      </View>

      <View style={styles.carte}>
        <Text style={styles.libelle}>Données</Text>
        <Text style={styles.valeur}>
          Les activités sont des données locales (src/data/activites.ts). Aucune API, aucune base de
          données, aucune authentification.
        </Text>
      </View>

      <Text style={styles.note}>TP5 — Navigation et Expo Router</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  contenu: {
    padding: espacements.grand,
    gap: espacements.moyen,
    backgroundColor: couleurs.fond,
    flexGrow: 1,
  },
  carte: {
    backgroundColor: couleurs.carte,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: couleurs.bordure,
    padding: espacements.grand,
    gap: 4,
  },
  libelle: {
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    color: couleurs.texteSecondaire,
  },
  valeur: {
    fontSize: 16,
    color: couleurs.texte,
    lineHeight: 22,
  },
  note: {
    fontSize: 13,
    color: couleurs.texteSecondaire,
    textAlign: 'center',
  },
});

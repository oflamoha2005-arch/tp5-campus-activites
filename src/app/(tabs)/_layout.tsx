import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { couleurs } from '@/constants/couleurs';

/** Les trois onglets : Accueil, Activités, Infos. */
export default function TabsLayout() {
  const insets = useSafeAreaInsets();
  const hauteurBarre = 58 + insets.bottom;

  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: couleurs.carte },
        headerTitleStyle: { color: couleurs.texte },
        headerShadowVisible: false,
        tabBarActiveTintColor: couleurs.primaire,
        tabBarInactiveTintColor: couleurs.texteSecondaire,
        tabBarStyle: {
          height: hauteurBarre,
          paddingTop: 8,
          paddingBottom: 10 + insets.bottom,
        },
        tabBarLabelStyle: { fontSize: 12, fontWeight: '600' },
        tabBarItemStyle: { paddingVertical: 2 },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Accueil',
          headerTitle: 'CampusActivités',
          tabBarIcon: () => <Text style={styles.icone}>🏠</Text>,
        }}
      />
      <Tabs.Screen
        name="activites"
        options={{
          title: 'Activités',
          headerTitle: 'Activités',
          tabBarIcon: () => <Text style={styles.icone}>📋</Text>,
        }}
      />
      <Tabs.Screen
        name="infos"
        options={{
          title: 'Infos',
          headerTitle: 'Infos',
          tabBarIcon: () => <Text style={styles.icone}>ℹ️</Text>,
        }}
      />
    </Tabs>
  );
}

const styles = {
  icone: { fontSize: 17, lineHeight: 20 },
};

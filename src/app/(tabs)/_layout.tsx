import { Tabs } from 'expo-router';

import { couleurs } from '@/constants/couleurs';

/** Les trois onglets : Accueil, Activités, Infos. */
export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: couleurs.carte },
        headerTitleStyle: { color: couleurs.texte },
        headerShadowVisible: false,
        tabBarActiveTintColor: couleurs.primaire,
        tabBarInactiveTintColor: couleurs.texteSecondaire,
      }}>
      <Tabs.Screen name="index" options={{ title: 'Accueil', headerTitle: 'CampusActivités' }} />
      <Tabs.Screen name="activites" options={{ title: 'Activités', headerTitle: 'Activités' }} />
      <Tabs.Screen name="infos" options={{ title: 'Infos', headerTitle: 'Infos' }} />
    </Tabs>
  );
}

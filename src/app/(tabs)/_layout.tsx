import { Tabs } from 'expo-router';
import { Text } from 'react-native';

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
      <Tabs.Screen
        name="index"
        options={{
          title: 'Accueil',
          headerTitle: 'CampusActivités',
          tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 18 }}>⌂</Text>,
        }}
      />
      <Tabs.Screen
        name="activites"
        options={{
          title: 'Activités',
          headerTitle: 'Activités',
          tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 16 }}>☰</Text>,
        }}
      />
      <Tabs.Screen
        name="infos"
        options={{
          title: 'Infos',
          headerTitle: 'Infos',
          tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 18 }}>ⓘ</Text>,
        }}
      />
    </Tabs>
  );
}

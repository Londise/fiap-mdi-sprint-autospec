import { Tabs, Redirect } from 'expo-router'
import { useAuth } from '../../context/AuthContext';

import Ionicons from '@expo/vector-icons/Ionicons'

export default function TabsLayout() {

  const { user, loading } = useAuth();

  if ( loading ) {
    return null;
  }

  if ( !user ) {
    return <Redirect href="/" />;
  }

  return (
    <Tabs
      screenOptions={{
        headerShown: false,

        tabBarStyle: {
          backgroundColor: '#0d0d0d',
          borderTopColor: '#1f1f1f',
          height: 70,
          paddingBottom: 8,
          paddingTop: 8,
        },

        tabBarActiveTintColor: '#06b6d4',

        tabBarInactiveTintColor: '#666',
      }}
    >

      <Tabs.Screen
        name="home"
        options={{
          title: 'Home',

          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="home-outline"
              size={size}
              color={color}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="comparar"
        options={{
          title: 'Comparar',

          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="git-compare-outline"
              size={size}
              color={color}
            />
          ),  
        }}
      />

      <Tabs.Screen
        name="perfil"
        options={{
          title: 'Perfil',

          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="person-outline"
              size={size}
              color={color}
            />
          ),
        }}
      />

    </Tabs>
  )
}
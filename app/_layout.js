// app/_layout.js

import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'

import { AuthProvider } from '../context/AuthContext'
import { CarsProvider } from '../context/CarsContext'

export default function RootLayout() {
  return (
    <AuthProvider>
      <CarsProvider>

        <StatusBar style="light" />

        <Stack
          screenOptions={{
            headerStyle: {
              backgroundColor: '#0a0a0a',
            },

            headerTintColor: '#06b6d4',

            contentStyle: {
              backgroundColor: '#0a0a0a',
            },
          }}
        >
          <Stack.Screen
            name="index"
            options={{ headerShown: false }}
          />

          <Stack.Screen
            name="cadastro"
            options={{ title: 'Cadastro' }}
          />

          {/* TABS */}
          <Stack.Screen
            name="(tabs)"
            options={{ headerShown: false }}
          />
        </Stack>

      </CarsProvider>
    </AuthProvider>
  )
}
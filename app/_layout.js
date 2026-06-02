// app/_layout.js
// Layout raiz do FloodVision

import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'

import { AuthProvider } from '../context/AuthContext'
import { FloodProvider } from '../context/FloodContext'

export default function RootLayout() {
  return (
    <AuthProvider>
      <FloodProvider>

        <StatusBar style="light" />

        <Stack
          screenOptions={{
            headerStyle: {
              backgroundColor: '#0a0a0a',
            },

            headerTintColor: '#3b82f6',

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

          <Stack.Screen
            name="(tabs)"
            options={{ headerShown: false }}
          />
        </Stack>

      </FloodProvider>
    </AuthProvider>
  )
}

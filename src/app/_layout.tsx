import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { colors } from '../constants/theme';
import { ArmarioProvider } from '../context/ArmarioContext';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <ArmarioProvider>
        <StatusBar style="dark" />
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.fondo } }}>
          <Stack.Screen name="(tabs)" />
        </Stack>
      </ArmarioProvider>
    </SafeAreaProvider>
  );
}

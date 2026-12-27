import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { BullionMobileProvider } from '../src/context/BullionMobileContext';

export default function RootLayout() {
  return (
    <BullionMobileProvider>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
      </Stack>
    </BullionMobileProvider>
  );
}

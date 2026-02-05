import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      <Stack.Screen name="(agent)" options={{ headerShown: false }} />
      <Stack.Screen name="(supervisor)" options={{ headerShown: false }} />
      <Stack.Screen name="(imprimerie)" options={{ headerShown: false }} />
    </Stack>
  );
}
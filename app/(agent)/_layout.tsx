// app/_layout.tsx - Remove auth logic
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="(auth)" />
      <Stack.Screen name="(agent)" />
      <Stack.Screen name="(supervisor)" />
      <Stack.Screen name="(imprimerie)" />
    </Stack>
  );
}
import { Stack } from 'expo-router';

export default function ImprimerieLayout() {
  return (
    <Stack>
      <Stack.Screen name="dashboard" options={{ title: 'Imprimerie' }} />
      <Stack.Screen name="print" options={{ title: 'Impression' }} />
      <Stack.Screen name="paste" options={{ title: 'Pose du sticker' }} />
    </Stack>
  );
}
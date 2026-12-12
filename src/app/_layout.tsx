import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="booking" options={{ title: 'Book a table' }} />
      <Stack.Screen name="dish/[id]" options={{ title: 'Dish details' }} />
    </Stack>
  );
}

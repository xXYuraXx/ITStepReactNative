import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Європротокол' }} />
      <Stack.Screen name="conditions" options={{ title: 'Умови оформлення' }} />
      <Stack.Screen name="datetime" options={{ title: 'Дата та час події' }} />
      <Stack.Screen name="participants" options={{ title: 'Учасники ДТП' }} />
      <Stack.Screen name="location" options={{ title: 'Місце події' }} />
      <Stack.Screen name="scheme" options={{ title: 'Схема ДТП' }} />
    </Stack>
  );
}

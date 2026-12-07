import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { colors } from '../shared/ui';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.brand },
          headerTintColor: '#ffffff',
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen name="index" options={{ title: 'Hackathon TransDev' }} />
      </Stack>
    </>
  );
}

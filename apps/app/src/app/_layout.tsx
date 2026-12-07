import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Image, StyleSheet } from 'react-native';
import logo from '../../assets/logo-white.png';
import { colors } from '../shared/ui';

// Logo blanc sur fond rouge : variante autorisée par la charte (docs/design.md).
function HeaderLogo() {
  return <Image source={logo} style={styles.logo} accessibilityLabel="Transdev Le Havre" />;
}

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.brand },
          headerTintColor: '#ffffff',
          headerRight: HeaderLogo,
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen name="index" options={{ title: 'Hackathon TransDev' }} />
      </Stack>
    </>
  );
}

const styles = StyleSheet.create({
  // Proportions du fichier officiel (264 × 96 px, soit 77 × 28) ; marge libre autour du logo.
  logo: { width: 77, height: 28, marginHorizontal: 8 },
});

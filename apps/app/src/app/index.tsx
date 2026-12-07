import Constants from 'expo-constants';
import { useNetworkState } from 'expo-network';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { fetchGreeting } from '../features/hello/hello';
import { onInstallAvailable } from '../shared/install';
import type { Runtime } from '../shared/platform';
import { currentRuntime, onIosWeb } from '../shared/runtime';
import { Card, colors } from '../shared/ui';

const RUNTIME_LABEL: Record<Runtime, string> = {
  'android-apk': 'APK Android',
  'installed-pwa': 'Web app installée',
  browser: 'Navigateur',
};

type Status = { text: string; ok: boolean };

function Fact({
  label,
  value,
  ok,
  testID,
}: {
  label: string;
  value: string;
  ok?: boolean;
  testID: string;
}) {
  return (
    <View style={styles.fact}>
      <Text style={styles.label}>{label}</Text>
      <Text
        testID={testID}
        style={[styles.value, ok === undefined ? null : ok ? styles.ok : styles.warn]}
      >
        {value}
      </Text>
    </View>
  );
}

function InstallCard() {
  const [install, setInstall] = useState<(() => Promise<boolean>) | null>(null);
  const [installed, setInstalled] = useState(false);
  const ios = onIosWeb();

  useEffect(() => {
    if (!ios) onInstallAvailable((open) => setInstall(() => open));
  }, [ios]);

  if (installed || (!ios && !install)) return null;
  return (
    <Card title="Installer l'application">
      <Text style={styles.text}>
        {ios
          ? "Dans Safari : bouton Partager, puis « Sur l'écran d'accueil »."
          : "Ajoutez l'application à votre écran d'accueil, elle fonctionnera hors ligne."}
      </Text>
      {install && (
        <Pressable
          role="button"
          style={styles.button}
          onPress={async () => setInstalled(await install())}
        >
          <Text style={styles.buttonText}>Installer</Text>
        </Pressable>
      )}
    </Card>
  );
}

export default function Home() {
  const runtime = currentRuntime();
  const network = useNetworkState();
  const [api, setApi] = useState<Status | null>(null);

  useEffect(() => {
    fetchGreeting('TransDev').then(
      (message) => setApi({ text: message, ok: true }),
      () => setApi({ text: 'injoignable', ok: false }),
    );
  }, []);

  const online = network.isConnected !== false;
  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Card title="Bienvenue">
        <Text style={styles.text}>
          Squelette de l'application : une base React Native (Expo), livrée en APK Android et en web
          app installable (Android + iOS).
        </Text>
        <Fact label="Exécution" value={RUNTIME_LABEL[runtime]} testID="runtime" />
        <Fact
          label="Réseau"
          value={online ? 'En ligne' : 'Hors ligne'}
          ok={online}
          testID="network"
        />
        <Fact label="Version" value={Constants.expoConfig?.version ?? '?'} testID="version" />
      </Card>
      <Card title="API">
        <Text style={styles.text}>
          Réponse du service <Text style={styles.code}>hello</Text> :{' '}
          <Text testID="api" style={api ? (api.ok ? styles.ok : styles.warn) : null}>
            {api?.text ?? '…'}
          </Text>
        </Text>
      </Card>
      {runtime === 'browser' && <InstallCard />}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, gap: 16, maxWidth: 720, width: '100%', alignSelf: 'center' },
  text: { fontSize: 15, lineHeight: 22, color: colors.text },
  code: { fontFamily: 'monospace' },
  fact: { flexDirection: 'row', gap: 12 },
  label: { width: 90, fontSize: 15, color: colors.muted },
  value: { flex: 1, fontSize: 15, color: colors.text },
  ok: { color: colors.ok, fontWeight: '600' },
  warn: { color: colors.warn, fontWeight: '600' },
  button: {
    alignSelf: 'flex-start',
    backgroundColor: colors.brand,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  buttonText: { color: '#ffffff', fontSize: 15, fontWeight: '600' },
});

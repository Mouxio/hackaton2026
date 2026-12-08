import Constants from 'expo-constants';
import { useNetworkState } from 'expo-network';
import { useEffect, useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { fetchGreeting } from './hello';
import { onInstallAvailable } from '../../shared/install';
import type { Runtime } from '../../shared/platform';
import { currentRuntime, onIosWeb } from '../../shared/runtime';
import { Card, colors } from '../../shared/ui';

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

export function useInstallation() {
  const [install, setInstall] = useState<(() => Promise<boolean>) | null>(null);
  const [installed, setInstalled] = useState(false);
  const [ios, setIos] = useState(false);

  useEffect(() => {
    if (Platform.OS !== 'web') return;
    setIos(onIosWeb());
    return onInstallAvailable((open) => setInstall(() => open));
  }, []);

  return { install, ios, installed, setInstalled };
}

function InstallCard({ installation }: { installation: ReturnType<typeof useInstallation> }) {
  const { install, ios, installed, setInstalled } = installation;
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

export function Diagnostics({
  installation,
}: {
  installation: ReturnType<typeof useInstallation>;
}) {
  return (
    <>
      <InstallCard installation={installation} />
      <EnvironmentDetails />
    </>
  );
}

function EnvironmentDetails() {
  const [runtime, setRuntime] = useState<Runtime | null>(null);
  const network = useNetworkState();
  const [api, setApi] = useState<Status | null>(null);

  useEffect(() => {
    setRuntime(currentRuntime());
    fetchGreeting('TransDev').then(
      (message) => setApi({ text: message, ok: true }),
      () => setApi({ text: 'injoignable', ok: false }),
    );
  }, []);

  const online = network.isConnected !== false;
  return (
    <View style={styles.content}>
      <Card title="Environnement technique">
        <Text style={styles.text}>Application React Native et web installable.</Text>
        <Fact label="Exécution" value={runtime ? RUNTIME_LABEL[runtime] : '…'} testID="runtime" />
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
    </View>
  );
}

const styles = StyleSheet.create({
  content: { gap: 12 },
  text: { fontSize: 15, lineHeight: 22, color: colors.text },
  code: { fontFamily: 'monospace' },
  fact: { flexDirection: 'row', gap: 12 },
  label: { width: 90, fontSize: 15, color: colors.muted },
  value: { flex: 1, fontSize: 15, color: colors.text },
  ok: { color: colors.ok, fontWeight: '600' },
  warn: { color: colors.warn, fontWeight: '600' },
  button: {
    alignSelf: 'flex-start',
    backgroundColor: colors.action,
    borderRadius: 0,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  buttonText: { color: '#ffffff', fontSize: 15, fontWeight: '600' },
});

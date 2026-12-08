import { Tabs } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Platform, Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Header } from '../features/home/Header';
import { ReportProvider } from '../features/reports/ReportState';
import { VoteProvider } from '../features/publications/VoteState';
import { Icon, type IconName } from '../shared/Icon';
import { colors, Copy, ui } from '../shared/ui';

const tabs: Record<string, { title: string; icon: IconName }> = {
  index: { title: 'Accueil', icon: 'house' },
  prevention: { title: 'Prévention', icon: 'shield-check' },
  report: { title: 'Signaler', icon: 'square-plus' },
  tracking: { title: 'Suivi', icon: 'clipboard-list' },
};

export default function RootLayout() {
  const { width } = useWindowDimensions();
  const desktop = Platform.OS === 'web' && width > 480;

  return (
    <SafeAreaView
      style={[styles.safeArea, desktop && styles.desktop]}
      edges={['top', 'bottom', 'left', 'right']}
    >
      <StatusBar style="dark" />
      <View style={[styles.shell, desktop && styles.desktopShell]}>
        <ReportProvider>
          <VoteProvider>
            <Header />
            <Tabs
              screenOptions={{
                headerShown: false,
                sceneStyle: { backgroundColor: colors.background },
              }}
              tabBar={({ state, emitter, navigateToTab }) => (
                <View
                  style={styles.nav}
                  accessibilityRole="tablist"
                  accessibilityLabel="Navigation principale"
                >
                  {state.routes.map((route, index) => {
                    const tab = tabs[route.name];
                    if (!tab) return null;
                    const selected = index === state.index;
                    return (
                      <Pressable
                        key={route.key}
                        accessibilityRole="tab"
                        aria-selected={selected}
                        style={({ pressed }) => [
                          styles.tab,
                          selected && styles.selected,
                          pressed && ui.pressed,
                        ]}
                        onPress={() => {
                          const event = emitter.emit({
                            type: 'tabPress',
                            target: route.key,
                            canPreventDefault: true,
                          });
                          if (!selected && !event.defaultPrevented) navigateToTab(route.key);
                        }}
                      >
                        <Icon name={tab.icon} color={selected ? colors.action : colors.muted} />
                        <Copy style={[ui.small, selected ? [ui.bold, ui.link] : ui.muted]}>
                          {tab.title}
                        </Copy>
                      </Pressable>
                    );
                  })}
                </View>
              )}
            >
              <Tabs.Screen name="index" options={{ title: tabs.index.title }} />
              <Tabs.Screen name="prevention" options={{ title: tabs.prevention.title }} />
              <Tabs.Screen name="report" options={{ title: tabs.report.title }} />
              <Tabs.Screen name="tracking" options={{ title: tabs.tracking.title }} />
            </Tabs>
          </VoteProvider>
        </ReportProvider>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.card },
  desktop: { backgroundColor: colors.desktop, paddingVertical: 24 },
  shell: {
    flex: 1,
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
    backgroundColor: colors.background,
  },
  desktopShell: { boxShadow: '0 12px 40px rgba(0, 0, 0, 0.07)' },
  nav: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderColor: colors.border,
  },
  tab: {
    flex: 1,
    minHeight: 65,
    padding: 4,
    alignItems: 'center',
    justifyContent: 'center',
    borderTopWidth: 2,
    borderTopColor: 'transparent',
    gap: 4,
  },
  selected: { borderTopColor: colors.brand },
});

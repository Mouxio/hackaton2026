import { Tabs, usePathname } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Platform, Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Header } from '../features/home/Header';
import { ReportProvider } from '../features/reports/ReportState';
import { LocalPublicationProvider } from '../features/publications/PublicationState';
import { VoteProvider } from '../features/publications/VoteState';
import { Icon, type IconName } from '../shared/Icon';
import { colors, Copy, ui } from '../shared/ui';

const tabs: Record<string, { title: string; icon: IconName }> = {
  index: { title: 'Accueil', icon: 'house' },
  prevention: { title: 'Prévention', icon: 'shield-check' },
  report: { title: 'Signaler', icon: 'triangle-alert' },
  tracking: { title: 'Suivi', icon: 'clipboard-check' },
};

export default function RootLayout() {
  const pathname = usePathname();
  const { width } = useWindowDimensions();
  const desktop = Platform.OS === 'web' && width > 480;

  return (
    <SafeAreaView
      style={[styles.safeArea, desktop && styles.desktop]}
      edges={['top', 'bottom', 'left', 'right']}
    >
      <StatusBar style="dark" />
      <View style={styles.shell}>
        <ReportProvider>
          <LocalPublicationProvider>
            <VoteProvider>
              <View style={pathname === '/' && styles.hidden}>
                <Header />
              </View>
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
                          style={({ pressed }) => [styles.tab, pressed && ui.pressed]}
                          onPress={() => {
                            const event = emitter.emit({
                              type: 'tabPress',
                              target: route.key,
                              canPreventDefault: true,
                            });
                            if (!selected && !event.defaultPrevented) navigateToTab(route.key);
                          }}
                        >
                          {selected && <View style={styles.indicator} />}
                          <Icon
                            name={selected && route.name === 'index' ? 'home-filled' : tab.icon}
                            size={27}
                            color={selected ? colors.brand : colors.text}
                          />
                          <Copy style={[styles.tabLabel, selected && styles.selectedLabel]}>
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
          </LocalPublicationProvider>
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
  hidden: { display: 'none' },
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
    paddingTop: 7,
    gap: 4,
  },
  indicator: {
    position: 'absolute',
    top: 2,
    width: '76%',
    height: 3,
    borderRadius: 2,
    backgroundColor: colors.brand,
  },
  tabLabel: { fontSize: 13, lineHeight: 18 },
  selectedLabel: { color: colors.action, fontWeight: '700' },
});

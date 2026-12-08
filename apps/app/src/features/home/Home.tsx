import { useState } from 'react';
import { useIsFocused, useRouter } from 'expo-router';
import { ScrollView, useWindowDimensions, View } from 'react-native';
import { useInstallation } from '../hello/Diagnostics';
import { Copy, ui } from '../../shared/ui';
import { HomeHeader } from './HomeHeader';
import { HomeSettings } from './HomeSettings';
import { Panel } from '../../shared/Panel';
import { PublicationDetail } from '../publications/PublicationDetail';
import { usePublications } from '../publications/PublicationState';
import { sortPublications } from '../publications/votes';
import { NewsSection } from './NewsSection';
import { PreventionCarousel } from './PreventionCarousel';
import { useHomePrevention } from './homeData';
import { homeMetrics as metrics, homeStyles as styles } from './homeStyles';
import type { PreventionItem } from './homeTypes';

type OpenPanel =
  | { kind: 'settings' | 'assistant' }
  | { kind: 'news'; id: string }
  | { kind: 'prevention'; item: PreventionItem };

export function Home() {
  const router = useRouter();
  const focused = useIsFocused();
  const { fontScale } = useWindowDimensions();
  const [layout, setLayout] = useState({ width: 0, height: 0 });
  const [panel, setPanel] = useState<OpenPanel | null>(null);
  const installation = useInstallation();
  const publications = usePublications();
  const prevention = useHomePrevention();
  const latest = sortPublications(publications.publications, 'recent', {}).slice(0, 3);
  const selectedNews = panel?.kind === 'news' ? publications.get(panel.id) : undefined;
  const compact = layout.height < metrics.compactHeight;
  const accessibleScroll =
    layout.height < metrics.fallbackHeight ||
    layout.width < metrics.fallbackWidth ||
    fontScale > metrics.fallbackFontScale;

  const content = layout.width > 0 && (
    <>
      <HomeHeader
        compact={compact}
        onSettings={() => setPanel({ kind: 'settings' })}
        onAssistant={() => setPanel({ kind: 'assistant' })}
      />
      <PreventionCarousel
        items={prevention.items}
        status={prevention.status}
        width={layout.width}
        compact={compact}
        onSelect={(item) => setPanel({ kind: 'prevention', item })}
      />
      <NewsSection
        items={latest}
        status={publications.status}
        width={layout.width}
        compact={compact}
        onSelect={(id) => setPanel({ kind: 'news', id })}
      />
    </>
  );

  return (
    <View
      style={[styles.screen, !focused && { display: 'none' }]}
      aria-hidden={!focused}
      accessibilityElementsHidden={!focused}
      importantForAccessibility={focused ? 'auto' : 'no-hide-descendants'}
      testID="home-screen"
      onLayout={({ nativeEvent }) => setLayout(nativeEvent.layout)}
    >
      {accessibleScroll ? (
        <ScrollView contentContainerStyle={styles.content}>{content}</ScrollView>
      ) : (
        <View style={[styles.screen, styles.content, compact && styles.contentCompact]}>
          {content}
        </View>
      )}
      {panel?.kind === 'settings' && (
        <HomeSettings
          installation={installation}
          onClose={() => setPanel(null)}
          onReport={(id) => {
            setPanel(null);
            router.navigate({ pathname: '/tracking', params: { reportId: id } });
          }}
        />
      )}
      {panel?.kind === 'assistant' && (
        <Panel title="Assistant" onClose={() => setPanel(null)}>
          <Copy>L’interface de l’assistant est en préparation.</Copy>
        </Panel>
      )}
      {panel?.kind === 'prevention' && (
        <Panel title={panel.item.title} onClose={() => setPanel(null)}>
          <Copy style={ui.bold}>{panel.item.category}</Copy>
          <Copy>{panel.item.description}</Copy>
        </Panel>
      )}
      {selectedNews && (
        <PublicationDetail
          publication={selectedNews}
          simulated={publications.simulated}
          onClose={() => setPanel(null)}
        />
      )}
    </View>
  );
}

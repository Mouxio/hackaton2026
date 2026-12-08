import { useState } from 'react';
import { useIsFocused, useRouter } from 'expo-router';
import { ScrollView, useWindowDimensions, View } from 'react-native';
import { Copy, ui } from '../../shared/ui';
import { Panel } from '../../shared/Panel';
import { PublicationDetail } from '../publications/PublicationDetail';
import { usePublications } from '../publications/PublicationState';
import { sortPublications } from '../publications/votes';
import { NewsSection } from './NewsSection';
import { PreventionCarousel } from './PreventionCarousel';
import { useHomePrevention } from './homeData';
import { homeMetrics as metrics, homeStyles as styles } from './homeStyles';
import type { PreventionItem } from './homeTypes';

type OpenPanel = { kind: 'news'; id: string } | { kind: 'prevention'; item: PreventionItem };

export function Home() {
  const router = useRouter();
  const focused = useIsFocused();
  const { fontScale } = useWindowDimensions();
  const [layout, setLayout] = useState({ width: 0, height: 0 });
  const [panel, setPanel] = useState<OpenPanel | null>(null);
  const publications = usePublications();
  const prevention = useHomePrevention();
  const latest = sortPublications(publications.publications, 'recent', {}).slice(0, 3);
  const selectedNews = panel?.kind === 'news' ? publications.get(panel.id) : undefined;
  const compact = layout.height < metrics.compactHeight - 58;
  const accessibleScroll =
    layout.height < metrics.fallbackHeight - 58 ||
    layout.width < metrics.fallbackWidth ||
    fontScale > metrics.fallbackFontScale;

  const content = layout.width > 0 && (
    <>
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
        onViewAll={() => router.navigate('/publications')}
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

import { useRef, useState, type ComponentRef } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Icon } from '../../shared/Icon';
import { colors, Copy, Page, PageHeading, ui } from '../../shared/ui';
import { ReportCard } from './ReportCard';
import { useReports } from './ReportState';

export function Tracking({ reportId, confirmation }: { reportId?: string; confirmation: boolean }) {
  const source = useReports();
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const positioned = useRef(false);
  const { reports, status } = source;
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(false);
  const [expandedId, setExpandedId] = useState(
    reportId ?? reports.find((report) => report.status === 'resolved')?.id,
  );

  async function refresh() {
    if (refreshing) return;
    setRefreshing(true);
    setError(false);
    try {
      await source.refresh();
    } catch {
      setError(true);
    } finally {
      setRefreshing(false);
    }
  }

  return (
    <Page scrollRef={scroll}>
      <PageHeading
        title="Mes remontées"
        intro="Suivez les réponses apportées à vos signalements."
      />
      {status === 'loading' && (
        <Copy accessibilityLiveRegion="polite">Chargement des remontées…</Copy>
      )}
      {(status === 'error' || error) && <Copy role="alert">Impossible d’actualiser le suivi.</Copy>}
      {!source.simulated && (
        <Pressable
          accessibilityRole="button"
          disabled={refreshing}
          onPress={refresh}
          style={ui.button}
        >
          <Copy style={ui.link}>{refreshing ? 'Actualisation…' : 'Actualiser le suivi'}</Copy>
        </Pressable>
      )}
      {status === 'ready' && !reports.length && <Copy>Aucune remontée.</Copy>}
      {confirmation && reportId && source.get(reportId)?.simulated && (
        <View style={[ui.row, styles.confirmation]}>
          <Icon name="circle-check" size={21} color={colors.ok} />
          <Copy style={[ui.grow, styles.message]} accessibilityLiveRegion="polite">
            Votre signalement a été enregistré dans la démonstration.
          </Copy>
        </View>
      )}
      {reports.map((report) => (
        <View
          key={report.id}
          onLayout={
            report.id === reportId
              ? ({ nativeEvent }) => {
                  if (positioned.current) return;
                  positioned.current = true;
                  const y = nativeEvent.layout.y;
                  requestAnimationFrame(() =>
                    scroll.current?.scrollTo({ y: Math.max(0, y - 12), animated: false }),
                  );
                }
              : undefined
          }
        >
          <ReportCard
            report={report}
            expanded={report.id === expandedId}
            onSelect={() => setExpandedId(expandedId === report.id ? undefined : report.id)}
          />
        </View>
      ))}
    </Page>
  );
}

const styles = StyleSheet.create({
  confirmation: { padding: 12, backgroundColor: colors.okBackground },
  message: { color: colors.ok },
});

import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Icon } from '../../shared/Icon';
import { colors, Copy, Page, PageHeading, ui } from '../../shared/ui';
import { ReportCard } from './ReportCard';
import { useReports } from './ReportState';

export function Tracking({ reportId, confirmation }: { reportId?: string; confirmation: boolean }) {
  const { reports } = useReports();
  const [expandedId, setExpandedId] = useState(
    reportId ?? reports.find((report) => report.status === 'resolved')?.id,
  );

  return (
    <Page>
      <PageHeading
        title="Mes remontées"
        intro="Suivez les réponses apportées à vos signalements."
      />
      {confirmation && reports.some((report) => report.id === reportId) && (
        <View style={[ui.row, styles.confirmation]}>
          <Icon name="circle-check" size={21} color={colors.ok} />
          <Copy style={[ui.grow, styles.message]} accessibilityLiveRegion="polite">
            Votre signalement a été enregistré dans la démonstration.
          </Copy>
        </View>
      )}
      {reports.map((report) => (
        <ReportCard
          key={report.id}
          report={report}
          expanded={report.id === expandedId}
          onSelect={() => setExpandedId(expandedId === report.id ? undefined : report.id)}
        />
      ))}
    </Page>
  );
}

const styles = StyleSheet.create({
  confirmation: { padding: 12, backgroundColor: colors.okBackground },
  message: { color: colors.ok },
});

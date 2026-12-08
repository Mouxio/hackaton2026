import { Pressable, StyleSheet, View } from 'react-native';
import { Icon } from '../../shared/Icon';
import { colors, Copy, ui } from '../../shared/ui';
import { privacyLabels } from '../../shared/privacy';
import { statuses } from './data';
import { categories, dangerLabels, natures, severityLabel, severityLabels } from './reportConfig';
import type { Report } from './reportTypes';
import { formatDate } from './demoReports';

const badgeStyles = StyleSheet.create({
  received: { color: colors.received, backgroundColor: colors.receivedBackground },
  progress: { color: colors.warn, backgroundColor: colors.warnBackground },
  resolved: { color: colors.ok, backgroundColor: colors.okBackground },
});

export function ReportCard({
  report,
  expanded = false,
  compact = false,
  onSelect,
}: {
  report: Report;
  expanded?: boolean;
  compact?: boolean;
  onSelect: () => void;
}) {
  const resolved = report.status === 'resolved';
  const statusLabel =
    report.simulated && report.status === 'received'
      ? 'Enregistré localement'
      : statuses[report.status];
  const safety = report.category === 'safety';

  if (compact) {
    return (
      <Pressable
        accessibilityRole="button"
        onPress={onSelect}
        style={({ pressed }) => [ui.card, ui.row, ui.button, pressed && ui.pressed]}
      >
        <Icon
          name={resolved ? 'circle-check' : safety ? 'shield-alert' : 'clipboard-list'}
          size={27}
          color={resolved ? colors.ok : colors.text}
        />
        <View style={ui.grow}>
          <Copy style={ui.bold}>{report.title}</Copy>
          <Copy style={[ui.small, { color: resolved ? colors.ok : colors.muted }]}>
            {statusLabel} · {resolved ? report.description : report.service}
          </Copy>
          {safety && <Copy style={[ui.small, ui.link]}>Risque de sécurité</Copy>}
        </View>
        <Icon name="chevron-right" size={18} color={colors.muted} />
      </Pressable>
    );
  }

  return (
    <View style={styles.card}>
      <Pressable
        accessibilityRole="button"
        aria-expanded={expanded}
        onPress={onSelect}
        style={({ pressed }) => [ui.card, pressed && ui.pressed]}
      >
        <View style={[ui.row, ui.between]}>
          <Copy style={[ui.small, styles.badge, badgeStyles[report.status]]}>{statusLabel}</Copy>
          <View style={expanded && styles.rotated}>
            <Icon name="chevron-right" size={16} color={colors.muted} />
          </View>
        </View>
        {safety && <Copy style={[ui.small, ui.link]}>Risque de sécurité</Copy>}
        <Copy style={ui.heading}>{report.title}</Copy>
        <Copy style={[ui.small, ui.muted]}>{report.service}</Copy>
      </Pressable>
      {expanded && (
        <View style={styles.details}>
          <ReportDetails report={report} />
          {report.timeline.map((entry, index) => (
            <View key={entry.title} style={styles.entry}>
              <Icon name="circle-check" size={19} color={colors.ok} />
              {index < report.timeline.length - 1 && <View style={styles.line} />}
              <View style={ui.grow}>
                <Copy>{entry.title}</Copy>
                <Copy style={[ui.small, ui.muted]}>{formatDate(entry.date)}</Copy>
                {entry.description && <Copy style={[ui.small, ui.muted]}>{entry.description}</Copy>}
              </View>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

function ReportDetails({ report }: { report: Report }) {
  const category = categories[report.category];
  const date = report.date ?? report.timeline[0]?.date;
  const privacy = report.simulated ? report.requestedPrivacy : report.confirmedPrivacy;
  return (
    <View style={styles.metadata}>
      {report.nature && <Copy style={ui.bold}>{natures[report.nature].label}</Copy>}
      <Copy>{category.label}</Copy>
      <Copy style={[ui.small, ui.muted]}>
        Référence {report.id}
        {date ? ` · ${formatDate(date)}` : ''}
      </Copy>
      <Copy>{report.description}</Copy>
      {!!report.context && (
        <Copy>
          {category.contextLabel} · {report.context}
        </Copy>
      )}
      {report.severity && (
        <Copy>
          {severityLabel(report.nature)} · {severityLabels[report.severity]}
        </Copy>
      )}
      {report.danger && <Copy>Danger encore présent ? {dangerLabels[report.danger]}</Copy>}
      {privacy && (
        <Copy style={ui.link}>
          Mode {privacyLabels[privacy]} · {report.simulated ? 'simulé' : 'confirmé'}
        </Copy>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.card },
  badge: { paddingHorizontal: 8, paddingVertical: 4 },
  rotated: { transform: [{ rotate: '90deg' }] },
  metadata: { gap: 4, paddingBottom: 8 },
  details: { paddingHorizontal: 12, paddingBottom: 4, gap: 4 },
  entry: { flexDirection: 'row', gap: 8, paddingBottom: 8 },
  line: {
    position: 'absolute',
    top: 19,
    bottom: 0,
    left: 9,
    width: 1,
    backgroundColor: colors.border,
  },
});

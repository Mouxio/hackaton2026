import { useState } from 'react';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { Diagnostics } from '../hello/Diagnostics';
import { healthReminders, tips } from '../prevention/data';
import { Publications } from '../publications/Publications';
import { ReportCard } from '../reports/ReportCard';
import { useReports } from '../reports/ReportState';
import { Icon } from '../../shared/Icon';
import { colors, Copy, Page, ui } from '../../shared/ui';

export function Home() {
  const router = useRouter();
  const { reports } = useReports();
  const [showDiagnostics, setShowDiagnostics] = useState(false);
  const latest = reports[0];

  return (
    <Page>
      <View style={styles.welcome}>
        <Copy style={[ui.muted, ui.small]}>LUNDI 7 DÉCEMBRE</Copy>
        <Copy style={ui.title} role="heading" aria-level={1}>
          Bonjour, Thomas.
        </Copy>
        <Copy style={ui.muted}>Ensemble, améliorons notre quotidien.</Copy>
      </View>
      <Pressable
        accessibilityRole="button"
        onPress={() => router.navigate('/report')}
        style={({ pressed }) => [ui.row, styles.hero, pressed && ui.pressed]}
      >
        <View style={[ui.grow, ui.header]}>
          <Icon name="message-square-plus" size={27} color={colors.card} />
          <Copy style={[ui.heading, styles.heroHeading, styles.onHero]}>
            Une difficulté sur le terrain ?
          </Copy>
          <Copy style={styles.onHero}>Faites-nous en part.</Copy>
        </View>
        <Icon name="arrow-right" size={27} color={colors.card} />
      </Pressable>
      <View>
        <View style={[ui.row, ui.between]}>
          <Copy style={ui.heading} role="heading" aria-level={2}>
            Vos remontées
          </Copy>
          <Pressable
            accessibilityRole="button"
            style={ui.button}
            onPress={() => router.navigate('/tracking')}
          >
            <Copy style={[ui.link, ui.small]}>Tout voir</Copy>
          </Pressable>
        </View>
        {latest && (
          <ReportCard
            report={latest}
            compact
            onSelect={() =>
              router.navigate({
                pathname: '/tracking',
                params: { reportId: latest.id },
              })
            }
          />
        )}
      </View>
      <View style={styles.safety}>
        <View style={ui.row}>
          <Icon name="shield-check" color={colors.ok} />
          <Copy style={[ui.small, ui.bold, styles.onSafety]}>LE RÉFLEXE SÉCU</Copy>
        </View>
        <Copy style={[ui.heading, styles.onSafety]} role="heading" aria-level={2}>
          Vigilance : {tips[0].title.toLowerCase()}
        </Copy>
        <Pressable
          accessibilityRole="button"
          style={[ui.row, ui.button, styles.safetyLink]}
          onPress={() => router.navigate('/prevention')}
        >
          <Copy style={styles.onSafety}>Consulter les conseils</Copy>
          <Icon name="arrow-right" size={15} color={colors.ok} />
        </Pressable>
      </View>
      <View style={ui.header}>
        <Copy style={ui.heading} role="heading" aria-level={2}>
          Santé au quotidien
        </Copy>
        <Copy style={ui.muted}>Rappels provisoires à consulter à l’arrêt.</Copy>
        {healthReminders.map((reminder) => (
          <View key={reminder.title} style={[ui.card, ui.row]}>
            <Icon name={reminder.icon} color={colors.ok} />
            <View style={ui.grow}>
              <Copy style={ui.bold}>{reminder.title}</Copy>
              <Copy>{reminder.description}</Copy>
            </View>
          </View>
        ))}
      </View>
      <Publications preview />
      <Pressable
        accessibilityRole="button"
        nativeID="install-app"
        aria-expanded={showDiagnostics}
        style={ui.button}
        onPress={() => setShowDiagnostics(!showDiagnostics)}
      >
        <Copy style={ui.link}>Installation et diagnostic</Copy>
      </Pressable>
      <Diagnostics visible={showDiagnostics} />
    </Page>
  );
}

const styles = StyleSheet.create({
  safetyLink: { alignSelf: 'flex-start' },
  welcome: { gap: 4 },
  hero: {
    padding: 16,
    gap: 12,
    borderLeftWidth: 4,
    borderLeftColor: colors.brand,
    backgroundColor: colors.action,
  },
  heroHeading: { fontSize: 18, lineHeight: 23 },
  onHero: { color: colors.card },
  safety: { backgroundColor: colors.okBackground, padding: 12, gap: 8 },
  onSafety: { color: colors.ok },
});

import { Pressable, View } from 'react-native';
import { Icon } from '../../shared/Icon';
import { privacyLabels } from '../../shared/privacy';
import { colors, Copy, ui } from '../../shared/ui';
import { reportStyles as styles } from './reportStyles';
import type { Report } from './reportTypes';

export function ReportReceipt({
  report,
  trackingAllowed,
  onTracking,
  onNew,
}: {
  report: Report;
  trackingAllowed: boolean;
  onTracking: () => void;
  onNew: () => void;
}) {
  const privacy = report.confirmedPrivacy ?? report.requestedPrivacy;
  const privacyStatus = report.simulated
    ? 'simulé'
    : report.confirmedPrivacy
      ? 'confirmé'
      : 'demandé';
  return (
    <View style={styles.receipt}>
      <View style={styles.successIcon}>
        <Icon name="circle-check" color={colors.ok} size={38} />
      </View>
      <Copy role="heading" aria-level={1} style={[styles.title, styles.centered]}>
        Remontée enregistrée
      </Copy>
      <Copy style={[styles.subtitle, styles.centered]}>
        {report.simulated
          ? 'Votre exemple a été ajouté au suivi de cette session. Aucun signalement réel n’a été transmis.'
          : 'Le service a enregistré votre remontée.'}
      </Copy>
      <View style={styles.reference}>
        <Copy style={styles.note}>
          {report.simulated ? 'Référence de démonstration' : 'Référence'}
        </Copy>
        <Copy style={ui.heading}>{report.id}</Copy>
      </View>
      {privacy && (
        <Copy style={[styles.tag, ui.link, ui.bold]}>
          Mode {privacyLabels[privacy]} {privacyStatus}
        </Copy>
      )}
      <Copy style={[styles.note, styles.centered]}>
        Cette référence ne constitue pas un code d’accès sécurisé.
      </Copy>
      {trackingAllowed && (
        <Pressable accessibilityRole="button" onPress={onTracking} style={styles.primary}>
          <Copy style={styles.primaryLabel}>Consulter le suivi</Copy>
          <Icon name="chevron-right" color={colors.card} size={17} />
        </Pressable>
      )}
      <Pressable accessibilityRole="button" onPress={onNew} style={styles.secondary}>
        <Copy style={[ui.link, ui.bold]}>Faire un autre signalement</Copy>
      </Pressable>
    </View>
  );
}

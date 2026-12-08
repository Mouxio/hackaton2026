import { Pressable, View } from 'react-native';
import { Icon } from '../../shared/Icon';
import { colors, Copy, ui } from '../../shared/ui';
import { privacyIcons, privacyLabels } from '../../shared/privacy';
import { categories, natures } from './reportConfig';
import type { DraftChanges } from './reportDrafts';
import { ReportFields } from './ReportFields';
import { EmergencyNotice } from './ReportSelection';
import { reportStyles as styles } from './reportStyles';
import type { ReportDraft } from './reportTypes';

export function ReportForm({
  draft,
  simulated,
  busy,
  error,
  onBack,
  onPrivacy,
  onChange,
  onSubmit,
}: {
  draft: ReportDraft;
  simulated: boolean;
  busy: boolean;
  error?: string;
  onBack: () => void;
  onPrivacy: () => void;
  onChange: (changes: DraftChanges) => void;
  onSubmit: () => void;
}) {
  const category = categories[draft.category];
  return (
    <>
      <View style={styles.headingRow}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Retour à la sélection"
          disabled={busy}
          onPress={onBack}
          style={styles.back}
        >
          <Icon name="arrow-left" />
        </Pressable>
        <Copy role="heading" aria-level={1} style={[ui.grow, styles.title]}>
          Signaler
        </Copy>
        <Copy style={styles.note}>Formulaire</Copy>
      </View>
      <View style={styles.summary}>
        <Icon name={category.icon} color={colors.action} size={26} />
        <View style={ui.grow}>
          <Copy style={styles.summaryNature}>{natures[draft.nature].label}</Copy>
          <Copy style={ui.bold}>{category.label}</Copy>
        </View>
      </View>
      <View style={styles.privacy}>
        <Icon name={privacyIcons[draft.privacy]} color={colors.action} size={19} />
        <Copy style={[ui.grow, ui.link, ui.bold]}>
          Mode {privacyLabels[draft.privacy]} · {simulated ? 'simulé' : 'demandé'}
        </Copy>
        <Pressable
          accessibilityRole="button"
          disabled={busy}
          onPress={onPrivacy}
          style={styles.edit}
        >
          <Copy style={[ui.link, ui.bold]}>Modifier</Copy>
        </Pressable>
      </View>
      <ReportFields draft={draft} disabled={busy} onChange={onChange} />
      {error && (
        <Copy role="alert" style={ui.link}>
          {error}
        </Copy>
      )}
      <View style={styles.footer}>
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ disabled: busy, busy }}
          disabled={busy}
          onPress={onSubmit}
          style={({ pressed }) => [styles.primary, (pressed || busy) && ui.pressed]}
        >
          <Copy style={styles.primaryLabel}>
            {busy
              ? 'Enregistrement…'
              : simulated
                ? 'Enregistrer la remontée (démo)'
                : 'Enregistrer la remontée'}
          </Copy>
          <Icon name="send" color={colors.card} size={18} />
        </Pressable>
        <EmergencyNotice />
        {simulated && (
          <Copy style={[styles.note, styles.centered]}>
            Utilisez uniquement des exemples fictifs.
          </Copy>
        )}
      </View>
    </>
  );
}

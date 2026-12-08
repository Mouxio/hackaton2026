import { Pressable, View } from 'react-native';
import { Icon } from '../../shared/Icon';
import { colors, Copy, ui } from '../../shared/ui';
import { categories, natures } from './reportConfig';
import { isValidPair } from './reportDrafts';
import { reportColors, reportMetrics, reportStyles as styles } from './reportStyles';
import type { EventNature, ReportCategoryId } from './reportTypes';

export function EmergencyNotice({ compact = false }: { compact?: boolean }) {
  return (
    <View style={[styles.notice, compact && styles.noticeCompact]}>
      <Icon name="triangle-alert" size={18} color={colors.action} />
      <Copy style={[ui.grow, styles.note]}>
        <Copy style={[styles.note, ui.bold]}>Danger immédiat ou urgence ?</Copy> Contactez le PCC et
        les secours si nécessaire.
      </Copy>
    </View>
  );
}

export function ReportSelection({
  nature,
  compact,
  simulated,
  available,
  onNature,
  onCategory,
}: {
  nature?: EventNature;
  compact: boolean;
  simulated: boolean;
  available: boolean;
  onNature: (nature: EventNature) => void;
  onCategory: (category: ReportCategoryId) => void;
}) {
  const group = [styles.group, compact && styles.groupCompact];
  return (
    <>
      <View>
        <Copy role="heading" aria-level={1} style={styles.title}>
          Signaler
        </Copy>
        <Copy style={styles.subtitle}>Quel événement souhaitez-vous faire remonter ?</Copy>
      </View>
      <View style={group}>
        <Copy role="heading" aria-level={2} style={styles.groupTitle}>
          1. Nature de l’événement
        </Copy>
        <View
          accessibilityRole="radiogroup"
          accessibilityLabel="Nature de l’événement"
          style={styles.natureGrid}
        >
          {(Object.keys(natures) as EventNature[]).map((id) => {
            const item = natures[id];
            const selected = id === nature;
            return (
              <Pressable
                key={id}
                accessibilityRole="radio"
                aria-checked={selected}
                accessibilityLabel={item.label}
                onPress={() => onNature(id)}
                style={({ pressed }) => [
                  styles.nature,
                  compact && styles.natureCompact,
                  selected && styles.natureSelected,
                  pressed && ui.pressed,
                ]}
              >
                <Icon
                  name={item.icon}
                  size={reportMetrics.icon}
                  color={selected ? colors.card : reportColors.red}
                />
                <Copy style={[styles.natureText, selected && styles.onAction]}>{item.label}</Copy>
              </Pressable>
            );
          })}
        </View>
        <Copy style={styles.note} accessibilityLiveRegion="polite">
          {nature ? natures[nature].description : 'Sélectionnez une option pour continuer.'}
        </Copy>
      </View>
      <View style={group}>
        <Copy role="heading" aria-level={2} style={styles.groupTitle}>
          2. Type d’événement
        </Copy>
        {(Object.keys(categories) as ReportCategoryId[])
          .filter((category) => !nature || isValidPair({ nature, category }))
          .map((id) => {
            const item = categories[id];
            const disabled = !nature || !available;
            return (
              <Pressable
                key={id}
                accessibilityRole="button"
                accessibilityState={{ disabled }}
                disabled={disabled}
                onPress={() => onCategory(id)}
                style={({ pressed }) => [
                  styles.category,
                  disabled && styles.disabled,
                  pressed && ui.pressed,
                ]}
              >
                <Icon name={item.icon} size={reportMetrics.icon} color={reportColors.red} />
                <Copy style={[ui.grow, ui.bold]}>{item.label}</Copy>
                <Icon name="chevron-right" size={17} />
              </Pressable>
            );
          })}
      </View>
      <View style={styles.footer}>
        <EmergencyNotice compact={compact} />
        {simulated && (
          <Copy style={[styles.note, styles.centered]}>
            Utilisez uniquement des exemples fictifs.
          </Copy>
        )}
      </View>
    </>
  );
}

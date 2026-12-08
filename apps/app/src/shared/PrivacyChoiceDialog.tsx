import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Icon } from './Icon';
import { Panel } from './Panel';
import { privacyIcons, type PrivacyMode } from './privacy';
import { colors, Copy, ui } from './ui';

type Props = {
  title: string;
  subtitle?: string;
  modes: readonly PrivacyMode[];
  labels: Record<PrivacyMode, { title: string; description: string }>;
  initial?: PrivacyMode;
  notice: string;
  confirmLabel: string;
  busy?: boolean;
  error?: string;
  onConfirm: (mode: PrivacyMode) => void;
  onCancel: () => void;
};

export function PrivacyChoiceDialog({
  title,
  subtitle,
  modes,
  labels,
  initial,
  notice,
  confirmLabel,
  busy,
  error,
  onConfirm,
  onCancel,
}: Props) {
  const [selection, select] = useState(initial);
  const selected = selection && modes.includes(selection) ? selection : modes[0];
  return (
    <Panel
      title={title}
      headingStyle={styles.title}
      onClose={() => {
        if (!busy) onCancel();
      }}
    >
      <Icon name="shield-check" color={colors.brand} size={29} />
      {subtitle && <Copy>{subtitle}</Copy>}
      <View
        accessibilityRole="radiogroup"
        accessibilityLabel="Mode de confidentialité"
        style={ui.header}
      >
        {modes.map((mode) => {
          const checked = mode === selected;
          return (
            <Pressable
              key={mode}
              accessibilityRole="radio"
              aria-checked={checked}
              accessibilityLabel={labels[mode].title}
              accessibilityHint={labels[mode].description}
              disabled={busy}
              onPress={() => select(mode)}
              style={({ pressed }) => [
                styles.option,
                checked && styles.selected,
                pressed && ui.pressed,
              ]}
            >
              <Icon name={privacyIcons[mode]} size={24} color={colors.action} />
              <View style={ui.grow}>
                <Copy style={ui.bold}>{labels[mode].title}</Copy>
                <Copy style={styles.note}>{labels[mode].description}</Copy>
              </View>
              <View style={styles.radio}>{checked && <View style={styles.checked} />}</View>
            </Pressable>
          );
        })}
      </View>
      <Copy style={styles.note}>{notice}</Copy>
      {error && (
        <Copy role="alert" style={ui.link}>
          {error}
        </Copy>
      )}
      <Pressable
        accessibilityRole="button"
        disabled={busy || !selected}
        onPress={() => selected && onConfirm(selected)}
        style={({ pressed }) => [styles.primary, (busy || !selected || pressed) && ui.pressed]}
      >
        <Copy style={styles.primaryLabel}>{confirmLabel}</Copy>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        disabled={busy}
        onPress={onCancel}
        style={styles.secondary}
      >
        <Copy style={[ui.bold, ui.muted]}>Annuler</Copy>
      </Pressable>
    </Panel>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 20, lineHeight: 25, paddingVertical: 8 },
  note: { color: colors.muted, fontSize: 12, lineHeight: 17 },
  option: {
    minHeight: 60,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    padding: 10,
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  selected: { backgroundColor: '#FFF0F3', borderColor: colors.brand },
  radio: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: colors.muted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checked: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.action },
  primary: {
    ...ui.button,
    backgroundColor: colors.action,
    borderRadius: 9,
    padding: 8,
    alignItems: 'center',
  },
  primaryLabel: { color: colors.card, fontWeight: '700', textAlign: 'center' },
  secondary: { ...ui.button, alignItems: 'center' },
});

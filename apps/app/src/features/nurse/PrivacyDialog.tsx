import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { Icon } from '../../shared/Icon';
import { Panel } from '../../shared/Panel';
import { Copy, ui } from '../../shared/ui';
import { privacyOptions } from './nurseService';
import { nurseColors as colors, nurseStyles as styles } from './nurseStyles';
import type { MessagingCapabilities, PrivacyMode } from './nurseTypes';

const labels = {
  anonymous: {
    title: 'Conversation anonyme',
    icon: 'eye-off',
    description: 'Mode prévu pour ne pas révéler votre identité à l’infirmière.',
  },
  identified: {
    title: 'Conversation nominative',
    icon: 'person',
    description: 'Mode prévu pour permettre à l’infirmière de vous identifier.',
  },
} as const;

export function PrivacyDialog({
  capabilities,
  busy,
  error,
  onConfirm,
  onCancel,
}: {
  capabilities: MessagingCapabilities;
  busy: boolean;
  error?: string;
  onConfirm: (mode: PrivacyMode) => void;
  onCancel: () => void;
}) {
  const options = privacyOptions(capabilities);
  const [selection, select] = useState<PrivacyMode | undefined>(options[0]);
  const selected = selection && options.includes(selection) ? selection : options[0];
  return (
    <Panel
      title="Comment souhaitez-vous échanger ?"
      headingStyle={styles.dialogTitle}
      onClose={() => {
        if (!busy) onCancel();
      }}
    >
      <Icon name="shield-check" color={colors.red} size={29} />
      <View
        accessibilityRole="radiogroup"
        accessibilityLabel="Mode de conversation"
        style={ui.header}
      >
        {options.map((mode) => {
          const option = labels[mode];
          const checked = mode === selected;
          return (
            <Pressable
              key={mode}
              accessibilityRole="radio"
              aria-checked={checked}
              accessibilityLabel={option.title}
              accessibilityHint={option.description}
              disabled={busy}
              onPress={() => select(mode)}
              style={({ pressed }) => [
                styles.option,
                checked && styles.optionSelected,
                pressed && ui.pressed,
              ]}
            >
              <Icon name={option.icon} size={24} color={colors.deep} />
              <View style={ui.grow}>
                <Copy style={ui.bold}>{option.title}</Copy>
                <Copy style={styles.note}>{option.description}</Copy>
              </View>
              <View style={styles.radio}>{checked && <View style={styles.radioChecked} />}</View>
            </Pressable>
          );
        })}
      </View>
      <Copy style={styles.note}>
        {capabilities.available
          ? 'Le mode choisi doit être confirmé par le service avant tout échange.'
          : 'Aperçu du futur service. Les modes de confidentialité ne sont pas encore opérationnels.'}
      </Copy>
      {error && (
        <Copy role="alert" style={ui.link}>
          {error}
        </Copy>
      )}
      <Pressable
        accessibilityRole="button"
        disabled={busy || !selected}
        onPress={() => selected && onConfirm(selected)}
        style={({ pressed }) => [
          styles.primary,
          (busy || !selected) && styles.disabled,
          pressed && ui.pressed,
        ]}
      >
        <Copy style={styles.primaryLabel}>
          {busy
            ? 'Ouverture…'
            : capabilities.available
              ? 'Démarrer la conversation'
              : 'Découvrir la messagerie'}
        </Copy>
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

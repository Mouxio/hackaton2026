import { Pressable, TextInput, View } from 'react-native';
import { Icon } from '../../shared/Icon';
import { colors } from '../../shared/ui';
import { nurseStyles as styles } from './nurseStyles';

export function MessageComposer({
  draft,
  enabled,
  busy,
  onChange,
  onSend,
}: {
  draft: string;
  enabled: boolean;
  busy: boolean;
  onChange: (draft: string) => void;
  onSend: () => void;
}) {
  const disabled = !enabled || busy || !draft.trim();
  return (
    <View style={styles.composer}>
      <TextInput
        testID="nurse-composer-input"
        accessibilityLabel="Votre message"
        aria-disabled={!enabled}
        tabIndex={enabled ? 0 : -1}
        editable={enabled}
        multiline
        maxLength={1000}
        value={enabled ? draft : ''}
        placeholder={enabled ? 'Votre message…' : 'Saisie indisponible'}
        placeholderTextColor={colors.muted}
        onChangeText={enabled ? onChange : undefined}
        style={[styles.input, !enabled && styles.inputDisabled]}
      />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={busy ? 'Envoi en cours' : 'Envoyer le message'}
        accessibilityState={{ disabled }}
        disabled={disabled}
        onPress={onSend}
        style={[styles.iconButton, styles.send, disabled && styles.disabled]}
      >
        <Icon name="send" color={colors.card} />
      </Pressable>
    </View>
  );
}

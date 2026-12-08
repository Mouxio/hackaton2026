import { Pressable, TextInput, View } from 'react-native';
import { colors, Copy, ui } from '../../shared/ui';
import {
  categories,
  dangerLabels,
  fieldLimits,
  severityLabel,
  severityLabels,
} from './reportConfig';
import { includesDanger, includesSeverity, type DraftChanges } from './reportDrafts';
import { reportStyles as styles } from './reportStyles';
import type { ReportDraft } from './reportTypes';

function Choices<T extends string>({
  title,
  values,
  value,
  disabled,
  onChange,
}: {
  title: string;
  values: Record<T, string>;
  value?: T;
  disabled: boolean;
  onChange: (value: T) => void;
}) {
  return (
    <View accessibilityRole="radiogroup" accessibilityLabel={title} style={styles.field}>
      <Copy style={ui.bold}>{title}</Copy>
      <View style={styles.choices}>
        {(Object.keys(values) as T[]).map((key) => (
          <Pressable
            key={key}
            accessibilityRole="radio"
            accessibilityLabel={values[key]}
            aria-checked={value === key}
            disabled={disabled}
            onPress={() => onChange(key)}
            style={({ pressed }) => [
              styles.choice,
              value === key && styles.choiceSelected,
              pressed && ui.pressed,
            ]}
          >
            <Copy style={[styles.choiceLabel, value === key && styles.selectedMark]}>
              {value === key ? '✓ ' : ''}
              {values[key]}
            </Copy>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

export function ReportFields({
  draft,
  disabled,
  onChange,
}: {
  draft: ReportDraft;
  disabled: boolean;
  onChange: (changes: DraftChanges) => void;
}) {
  const category = categories[draft.category];
  const fields = [
    { key: 'title', label: 'Titre', placeholder: category.titleExample, multiline: false },
    {
      key: 'context',
      label: category.contextLabel,
      placeholder: category.contextExample,
      multiline: false,
    },
    {
      key: 'description',
      label: 'Description',
      placeholder: 'Que s’est-il passé ?',
      multiline: true,
    },
  ] as const;
  return (
    <>
      {fields.map(({ key, label, placeholder, multiline }) => (
        <View key={key} style={styles.field}>
          <Copy style={ui.bold}>
            {label}
            {key === 'context' && <Copy style={styles.note}> · facultatif</Copy>}
          </Copy>
          <TextInput
            accessibilityLabel={label}
            aria-required={key !== 'context'}
            editable={!disabled}
            style={[styles.input, multiline && styles.textarea]}
            placeholder={placeholder}
            placeholderTextColor={colors.muted}
            maxLength={fieldLimits[key]}
            value={draft[key]}
            multiline={multiline}
            onChangeText={(text) => onChange({ [key]: text })}
          />
        </View>
      ))}
      {includesDanger(draft) && (
        <Choices
          title="Danger encore présent ?"
          values={dangerLabels}
          value={draft.danger}
          disabled={disabled}
          onChange={(danger) => onChange({ danger })}
        />
      )}
      {includesSeverity(draft) && (
        <Choices
          title={severityLabel(draft.nature)}
          values={severityLabels}
          value={draft.severity}
          disabled={disabled}
          onChange={(severity) => onChange({ severity })}
        />
      )}
    </>
  );
}

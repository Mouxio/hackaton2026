import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { colors, Copy, ui } from '../../shared/ui';
import { PublicationIllustration } from './PublicationItem';
import type { IllustrationOption, PublicationFields, PublicationImage } from './types';

const fields = [
  { key: 'title', label: 'Titre', maxLength: 100 },
  { key: 'category', label: 'Catégorie', maxLength: 45 },
  { key: 'author', label: 'Auteur', maxLength: 80 },
  { key: 'date', label: 'Date (AAAA-MM-JJ)', maxLength: 10 },
  { key: 'content', label: 'Contenu', maxLength: 3000, multiline: true },
] as const;

export function PublicationForm({
  initial,
  simulated,
  illustrations,
  onSubmit,
}: {
  initial?: PublicationFields;
  simulated: boolean;
  illustrations: readonly IllustrationOption[];
  onSubmit: (fields: PublicationFields) => Promise<void>;
}) {
  const [values, setValues] = useState<PublicationFields>(() => ({
    title: initial?.title ?? '',
    category: initial?.category ?? '',
    author: initial?.author ?? '',
    content: initial?.content ?? '',
    date: initial?.date ?? new Date().toISOString().slice(0, 10),
    image: initial?.image,
  }));
  const [issue, setIssue] = useState('');
  const [saving, setSaving] = useState(false);

  async function submit() {
    if (saving) return;
    const cleaned = {
      title: values.title.trim(),
      category: values.category.trim(),
      author: values.author.trim(),
      content: values.content.trim(),
      date: values.date.trim(),
      image: values.image,
    };
    if (fields.some(({ key }) => !cleaned[key])) {
      setIssue('Renseignez le titre, la catégorie, l’auteur, la date et le contenu.');
      return;
    }
    const date = new Date(`${cleaned.date}T00:00:00.000Z`);
    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(cleaned.date) ||
      Number.isNaN(date.getTime()) ||
      date.toISOString().slice(0, 10) !== cleaned.date
    ) {
      setIssue('Renseignez une date valide au format AAAA-MM-JJ.');
      return;
    }
    setIssue('');
    setSaving(true);
    try {
      await onSubmit(cleaned);
    } catch {
      setIssue('La publication n’a pas pu être enregistrée. Réessayez.');
      setSaving(false);
    }
  }

  const choices: { id: string; label: string; image?: PublicationImage }[] = [
    { id: 'none', label: 'Sans illustration' },
    ...illustrations.map(({ id, label, source }) => ({
      id,
      label,
      image: { presetId: id, source },
    })),
  ];
  if (initial?.image && !initial.image.presetId) {
    choices.push({ id: 'current', label: 'Illustration actuelle', image: initial.image });
  }
  const selected = values.image ? (values.image.presetId ?? 'current') : 'none';

  return (
    <View style={styles.form}>
      {simulated && (
        <Copy style={ui.muted}>
          Démonstration locale. Aucune publication n’est transmise au serveur.
        </Copy>
      )}
      {fields.map((field) => {
        const multiline = 'multiline' in field;
        return (
          <View key={field.key}>
            <Copy style={ui.bold}>{field.label}</Copy>
            <TextInput
              accessibilityLabel={field.label}
              style={[styles.input, multiline && styles.multiline]}
              value={values[field.key]}
              multiline={multiline}
              maxLength={field.maxLength}
              onChangeText={(text) => setValues((previous) => ({ ...previous, [field.key]: text }))}
            />
          </View>
        );
      })}
      <Copy style={ui.bold}>Illustration facultative</Copy>
      <View accessibilityRole="radiogroup" accessibilityLabel="Illustration" style={styles.options}>
        {choices.map(({ id, label, image }) => (
          <Pressable
            key={id}
            accessibilityRole="radio"
            accessibilityState={{ checked: selected === id }}
            accessibilityLabel={label}
            onPress={() => setValues((previous) => ({ ...previous, image }))}
            style={[styles.option, selected === id && styles.selected]}
          >
            {image && <PublicationIllustration image={image} style={styles.thumbnail} />}
            <Copy style={selected === id && ui.bold}>{label}</Copy>
          </Pressable>
        ))}
      </View>
      {!!issue && (
        <Copy role="alert" style={ui.link}>
          {issue}
        </Copy>
      )}
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ disabled: saving }}
        disabled={saving}
        onPress={submit}
        style={[ui.button, styles.submit]}
      >
        <Copy style={styles.submitLabel}>
          {saving ? 'Enregistrement…' : 'Enregistrer la publication'}
        </Copy>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  form: { gap: 10 },
  input: {
    ...ui.text,
    minHeight: 48,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 8,
    fontSize: 16,
  },
  multiline: { minHeight: 96, textAlignVertical: 'top' },
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  option: {
    minHeight: 48,
    padding: 6,
    borderWidth: 1,
    borderColor: colors.border,
    justifyContent: 'center',
  },
  selected: { borderColor: colors.action, backgroundColor: colors.okBackground },
  thumbnail: { width: 84, aspectRatio: 16 / 9 },
  submit: { backgroundColor: colors.action, paddingHorizontal: 12 },
  submitLabel: { color: colors.card, fontWeight: '700' },
});

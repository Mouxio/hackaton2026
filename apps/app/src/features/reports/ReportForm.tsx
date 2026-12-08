import { useState } from 'react';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { Icon, type IconName } from '../../shared/Icon';
import { colors, Copy, Page, PageHeading, ui } from '../../shared/ui';
import { categories, type Category } from './data';
import { useReports } from './ReportState';

const categoryIcons: Record<Category['id'], IconName> = {
  safety: 'shield-alert',
  vehicle: 'bus-front',
  infrastructure: 'building-2',
  work: 'users',
  idea: 'lightbulb',
};

export function ReportForm() {
  const router = useRouter();
  const { submitReport } = useReports();
  const [category, setCategory] = useState<Category | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  function send() {
    if (!category) return;
    if (!title.trim() || !description.trim()) {
      setError('Renseignez un titre et une description.');
      return;
    }
    const report = submitReport({ category, title: title.trim(), description: description.trim() });
    setCategory(null);
    setTitle('');
    setDescription('');
    setError('');
    router.navigate({ pathname: '/tracking', params: { reportId: report.id, confirmation: '1' } });
  }

  const note = [ui.small, ui.muted, styles.note];

  return (
    <Page>
      <PageHeading title="Faire une remontée" intro="Quel problème rencontrez-vous ?" />
      {category ? (
        <View style={ui.card}>
          <Pressable
            accessibilityRole="button"
            style={[ui.row, ui.button, styles.back]}
            onPress={() => {
              setCategory(null);
              setError('');
            }}
          >
            <Icon name="arrow-left" size={17} color={colors.action} />
            <Copy style={ui.link}>Changer de catégorie</Copy>
          </Pressable>
          <View style={ui.row}>
            <Icon name={categoryIcons[category.id]} color={colors.action} />
            <Copy style={[ui.heading, ui.grow]}>{category.label}</Copy>
          </View>
          <Copy style={ui.bold}>Titre</Copy>
          <TextInput
            autoFocus
            accessibilityLabel="Titre"
            style={styles.input}
            value={title}
            placeholder="Ex. Éclairage au dépôt"
            placeholderTextColor={colors.muted}
            maxLength={100}
            onChangeText={setTitle}
          />
          <Copy style={ui.bold}>Description</Copy>
          <TextInput
            accessibilityLabel="Description"
            style={[styles.input, styles.description]}
            value={description}
            placeholder="Décrivez la situation et indiquez le lieu si possible."
            placeholderTextColor={colors.muted}
            maxLength={1000}
            multiline
            onChangeText={setDescription}
          />
          <Copy style={note}>
            Remontée fictive, visible dans l’onglet Suivi pendant cette session. Utilisez des
            exemples sans données personnelles ou de santé.
          </Copy>
          {!!error && (
            <Copy role="alert" style={ui.link}>
              {error}
            </Copy>
          )}
          <Pressable
            accessibilityRole="button"
            style={({ pressed }) => [
              ui.button,
              ui.row,
              ui.between,
              styles.send,
              pressed && ui.pressed,
            ]}
            onPress={send}
          >
            <Copy style={[ui.grow, ui.bold, styles.sendText]}>Envoyer le signalement</Copy>
            <Icon name="arrow-right" size={18} color={colors.card} />
          </Pressable>
        </View>
      ) : (
        <>
          {categories.map((item) => (
            <Pressable
              key={item.id}
              accessibilityRole="button"
              style={({ pressed }) => [ui.card, ui.row, ui.button, pressed && ui.pressed]}
              onPress={() => setCategory(item)}
            >
              <Icon name={categoryIcons[item.id]} color={colors.action} />
              <Copy style={ui.grow}>{item.label}</Copy>
              <Icon name="chevron-right" size={17} color={colors.muted} />
            </Pressable>
          ))}
          <Copy style={note}>Choisissez une catégorie pour simuler un signalement.</Copy>
        </>
      )}
    </Page>
  );
}

const styles = StyleSheet.create({
  back: { alignSelf: 'flex-start' },
  input: {
    ...ui.text,
    width: '100%',
    minHeight: 48,
    padding: 8,
    fontSize: 16,
    lineHeight: 21,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.background,
  },
  description: { minHeight: 114, textAlignVertical: 'top' },
  send: { padding: 12, backgroundColor: colors.action },
  sendText: { color: colors.card },
  note: { fontStyle: 'italic' },
});

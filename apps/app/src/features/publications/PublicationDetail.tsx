import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Panel } from '../../shared/Panel';
import { Copy, ui } from '../../shared/ui';
import { PublicationIllustration } from './PublicationItem';
import { VoteButton } from './VoteButton';
import type { Publication } from './types';

const dateFormat = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long', timeZone: 'UTC' });

export function PublicationDetail({
  publication,
  simulated,
  onClose,
  onEdit,
  onRemove,
}: {
  publication: Publication;
  simulated: boolean;
  onClose: () => void;
  onEdit?: () => void;
  onRemove?: () => Promise<void>;
}) {
  const date = new Date(publication.date);
  const [confirm, setConfirm] = useState(false);
  const [removing, setRemoving] = useState(false);
  const [error, setError] = useState(false);

  async function remove() {
    if (!onRemove || removing) return;
    setRemoving(true);
    setError(false);
    try {
      await onRemove();
    } catch {
      setRemoving(false);
      setError(true);
    }
  }

  return (
    <Panel title={publication.title} onClose={onClose}>
      <PublicationIllustration image={publication.image} style={styles.image} />
      <Copy style={ui.bold}>{publication.category}</Copy>
      <Copy style={ui.muted}>
        {publication.author}
        {Number.isNaN(date.getTime()) ? '' : ` · ${dateFormat.format(date)}`}
      </Copy>
      <Copy>{publication.content}</Copy>
      {simulated && (
        <Copy style={ui.muted}>Publication de démonstration · aucune transmission au serveur.</Copy>
      )}
      <VoteButton publication={publication} />
      {(onEdit || onRemove) && (
        <View style={styles.actions}>
          {onEdit && !confirm && (
            <Pressable accessibilityRole="button" onPress={onEdit} style={ui.button}>
              <Copy style={ui.link}>Modifier la publication</Copy>
            </Pressable>
          )}
          {onRemove && !confirm && (
            <Pressable
              accessibilityRole="button"
              onPress={() => setConfirm(true)}
              style={ui.button}
            >
              <Copy style={ui.link}>Supprimer la publication</Copy>
            </Pressable>
          )}
          {confirm && (
            <>
              <Copy>Supprimer cette publication ?</Copy>
              <Pressable
                accessibilityRole="button"
                onPress={remove}
                disabled={removing}
                style={ui.button}
              >
                <Copy style={ui.link}>Confirmer la suppression</Copy>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                onPress={() => setConfirm(false)}
                disabled={removing}
                style={ui.button}
              >
                <Copy>Annuler</Copy>
              </Pressable>
            </>
          )}
          {error && <Copy role="alert">La publication n’a pas pu être supprimée.</Copy>}
        </View>
      )}
    </Panel>
  );
}

const styles = StyleSheet.create({
  image: { width: '100%', aspectRatio: 16 / 9, borderRadius: 9 },
  actions: { gap: 4 },
});

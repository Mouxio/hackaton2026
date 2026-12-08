import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Icon } from '../../shared/Icon';
import { Card, colors, Copy, ui } from '../../shared/ui';
import { publications, type Publication } from './data';
import { useVotes } from './VoteState';
import { sortPublications, voteCount, type PublicationOrder } from './votes';

export function VoteButton({ publication }: { publication: Publication }) {
  const { votes, toggleVote } = useVotes();
  const active = votes[publication.id] === true;
  const count = voteCount(publication, votes);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${active ? 'Retirer mon soutien' : 'Soutenir'} · ${publication.title} · ${count}`}
      style={({ pressed }) => [
        ui.row,
        ui.button,
        styles.vote,
        active && styles.active,
        pressed && ui.pressed,
      ]}
      onPress={() => toggleVote(publication.id)}
    >
      <Icon name="thumbs-up" size={17} color={colors.action} />
      <Copy style={[ui.link, active && ui.bold]}>
        {active ? 'Soutenu' : 'Soutenir'} · {count}
      </Copy>
    </Pressable>
  );
}

export function Publications({ preview = false }: { preview?: boolean }) {
  const { votes } = useVotes();
  const [order, setOrder] = useState<PublicationOrder>('recent');
  const items = sortPublications(publications, order, votes);
  return (
    <View style={styles.list}>
      <Copy role="heading" aria-level={2} style={ui.heading}>
        Actualités de démonstration
      </Copy>
      {!preview && (
        <View
          style={ui.row}
          accessibilityRole="radiogroup"
          accessibilityLabel="Trier les actualités"
        >
          <Pressable
            accessibilityRole="radio"
            aria-checked={order === 'recent'}
            style={[ui.button, styles.sort]}
            onPress={() => setOrder('recent')}
          >
            <Copy style={[ui.link, order === 'recent' && ui.bold]}>Plus récentes</Copy>
          </Pressable>
          <Pressable
            accessibilityRole="radio"
            aria-checked={order === 'popular'}
            style={[ui.button, styles.sort]}
            onPress={() => setOrder('popular')}
          >
            <Copy style={[ui.link, order === 'popular' && ui.bold]}>Les plus soutenues</Copy>
          </Pressable>
        </View>
      )}
      {(preview ? items.slice(0, 1) : items).map((publication) => (
        <Card title={publication.title} key={publication.id}>
          <Copy>{publication.summary}</Copy>
          <VoteButton publication={publication} />
        </Card>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { gap: 8 },
  vote: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },
  active: { backgroundColor: colors.okBackground, borderColor: colors.ok },
  sort: { paddingHorizontal: 6 },
});

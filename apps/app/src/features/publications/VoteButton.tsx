import { Pressable, StyleSheet } from 'react-native';
import { Icon } from '../../shared/Icon';
import { colors, Copy, ui } from '../../shared/ui';
import { useVotes } from './VoteState';
import type { Publication } from './types';
import { voteCount } from './votes';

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

const styles = StyleSheet.create({
  vote: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },
  active: { backgroundColor: colors.okBackground, borderColor: colors.ok },
});

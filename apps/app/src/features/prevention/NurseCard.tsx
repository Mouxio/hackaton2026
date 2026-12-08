import { Pressable, View } from 'react-native';
import { Icon } from '../../shared/Icon';
import { colors, Copy, ui } from '../../shared/ui';
import { nurseColors } from '../nurse/nurseStyles';
import { preventionStyles as styles } from './preventionStyles';

export function NurseCard({
  compact,
  available,
  loading,
  resumable,
  unreadCount,
  onOpen,
}: {
  compact: boolean;
  available: boolean;
  loading: boolean;
  resumable: boolean;
  unreadCount: number;
  onOpen: () => void;
}) {
  const button = resumable ? 'Reprendre la conversation' : 'Démarrer une conversation';
  return (
    <View style={[styles.nurseCard, compact && styles.nurseCardCompact]}>
      <View style={ui.row}>
        <View style={[styles.emblem, compact && styles.emblemCompact]}>
          <Icon name="nurse" color={colors.card} size={compact ? 36 : 43} />
        </View>
        <View style={ui.grow}>
          <Copy
            role="heading"
            aria-level={2}
            style={[styles.nurseTitle, compact && styles.nurseTitleCompact]}
          >
            Parler à l’infirmière
          </Copy>
          <Copy style={styles.nurseCopy}>Une question sur votre santé ou votre bien-être ?</Copy>
        </View>
      </View>
      <Pressable
        accessibilityRole="button"
        disabled={loading}
        onPress={onOpen}
        style={({ pressed }) => [styles.cta, (pressed || loading) && ui.pressed]}
      >
        <Icon name="chat" color={nurseColors.deep} size={20} />
        <Copy style={[ui.grow, styles.ctaText]}>{button}</Copy>
        <Icon name="chevron-right" color={nurseColors.deep} size={16} />
      </Pressable>
      {!available && (
        <Copy style={styles.serviceStatus}>
          {loading ? 'Vérification du service…' : 'Service en préparation'}
        </Copy>
      )}
      {!!unreadCount && (
        <Copy accessibilityLiveRegion="polite" style={styles.unread}>
          {unreadCount} {unreadCount === 1 ? 'réponse non lue' : 'réponses non lues'}
        </Copy>
      )}
    </View>
  );
}

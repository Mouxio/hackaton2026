import { Image, Pressable, StyleSheet, View } from 'react-native';
import logo from '../../../assets/home/transdev-wordmark.png';
import { Icon } from '../../shared/Icon';
import { colors, ui } from '../../shared/ui';
const metrics = { gutter: 16, touch: 48, logoWidth: 138, logoHeight: 45, headerIcon: 32 };

type Props = {
  compact: boolean;
  unread: boolean;
  onSettings: () => void;
  onAssistant: () => void;
};

export function AppHeader({ compact, unread, onSettings, onAssistant }: Props) {
  return (
    <View style={[styles.header, compact && styles.headerCompact]}>
      <Image
        source={logo}
        resizeMode="contain"
        style={{ width: metrics.logoWidth, height: metrics.logoHeight }}
        accessibilityLabel="Transdev"
      />
      <View style={styles.headerActions}>
        <Pressable
          nativeID="install-app"
          accessibilityRole="button"
          accessibilityLabel="Paramètres"
          accessibilityHint={
            unread
              ? 'Notification non lue. Ouvre les paramètres.'
              : 'Ouvre les notifications, les rappels santé, l’installation et le diagnostic.'
          }
          onPress={onSettings}
          style={({ pressed }) => [styles.iconButton, pressed && ui.pressed]}
        >
          <Icon name="settings" size={metrics.headerIcon} />
          {unread && <View style={styles.notificationDot} />}
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Assistant"
          onPress={onAssistant}
          style={({ pressed }) => [styles.iconButton, pressed && ui.pressed]}
        >
          <Icon name="assistant-bubble" size={metrics.headerIcon + 5} color={colors.brand} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: colors.card,
    paddingHorizontal: metrics.gutter,
    paddingTop: 10,
    minHeight: 86,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerCompact: { minHeight: 58, paddingTop: 2 },
  headerActions: { flexDirection: 'row', gap: 5 },
  iconButton: {
    width: metrics.touch,
    height: metrics.touch,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notificationDot: {
    position: 'absolute',
    top: 7,
    right: 7,
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: colors.brand,
  },
});

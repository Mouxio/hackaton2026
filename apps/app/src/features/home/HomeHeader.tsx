import { Image, Pressable, View } from 'react-native';
import logo from '../../../assets/home/transdev-wordmark.png';
import { Icon } from '../../shared/Icon';
import { colors, ui } from '../../shared/ui';
import { homeMetrics, homeStyles as styles } from './homeStyles';

type Props = {
  compact: boolean;
  onSettings: () => void;
  onAssistant: () => void;
};

export function HomeHeader({ compact, onSettings, onAssistant }: Props) {
  return (
    <View style={[styles.header, compact && styles.headerCompact]}>
      <Image
        source={logo}
        resizeMode="contain"
        style={{ width: homeMetrics.logoWidth, height: homeMetrics.logoHeight }}
        accessibilityLabel="Transdev"
      />
      <View style={styles.headerActions}>
        <Pressable
          nativeID="install-app"
          accessibilityRole="button"
          accessibilityLabel="Paramètres"
          accessibilityHint="Ouvre les notifications, les rappels santé, l’installation et le diagnostic."
          onPress={onSettings}
          style={({ pressed }) => [styles.iconButton, pressed && ui.pressed]}
        >
          <Icon name="settings" size={homeMetrics.headerIcon} />
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Assistant"
          onPress={onAssistant}
          style={({ pressed }) => [styles.iconButton, pressed && ui.pressed]}
        >
          <Icon name="assistant-bubble" size={homeMetrics.headerIcon + 5} color={colors.brand} />
        </Pressable>
      </View>
    </View>
  );
}

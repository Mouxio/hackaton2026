import type { ReactNode } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
  type StyleProp,
  type TextStyle,
} from 'react-native';
import { Copy, colors, ui } from './ui';

export function Panel({
  title,
  headingStyle,
  children,
  onClose,
}: {
  title: string;
  headingStyle?: StyleProp<TextStyle>;
  children: ReactNode;
  onClose: () => void;
}) {
  return (
    <Modal visible transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View accessibilityViewIsModal style={styles.panel}>
          <View style={styles.header}>
            <Copy role="heading" aria-level={2} style={[ui.heading, ui.grow, headingStyle]}>
              {title}
            </Copy>
            <Pressable
              accessibilityRole="button"
              onPress={onClose}
              style={({ pressed }) => [ui.button, pressed && ui.pressed]}
            >
              <Copy style={[ui.link, ui.bold]}>Fermer</Copy>
            </Pressable>
          </View>
          <ScrollView contentContainerStyle={styles.body}>{children}</ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 18,
    backgroundColor: 'rgba(0,0,0,0.44)',
  },
  panel: {
    width: '100%',
    maxWidth: 448,
    maxHeight: '85%',
    backgroundColor: colors.card,
    borderRadius: 9,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
  },
  body: { padding: 16, gap: 12 },
});

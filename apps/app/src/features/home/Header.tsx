import { useState } from 'react';
import { useRouter } from 'expo-router';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import logo from '../../../assets/source/transdev-le-havre-red.png';
import { notifications } from '../reports/data';
import { Icon } from '../../shared/Icon';
import { colors, Copy, ui } from '../../shared/ui';

export function Header() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [unread, setUnread] = useState(notifications.length > 0);

  return (
    <View style={styles.header}>
      <View style={[ui.row, ui.between, styles.inner]}>
        <Image
          source={logo}
          resizeMode="contain"
          style={styles.logo}
          accessibilityLabel="Transdev Le Havre"
        />
        <Pressable
          style={styles.bell}
          accessibilityRole="button"
          accessibilityLabel={unread ? 'Notifications, nouvelle notification' : 'Notifications'}
          aria-expanded={open}
          onPress={() => {
            setOpen(!open);
            setUnread(false);
          }}
        >
          <Icon name="bell" />
          {unread && <View style={styles.dot} />}
        </Pressable>
      </View>
      {open && (
        <View style={styles.panel}>
          <Copy style={ui.heading} role="heading" aria-level={2}>
            Notifications
          </Copy>
          {notifications.map(({ id, message }) => (
            <Pressable
              key={id}
              accessibilityRole="button"
              style={ui.button}
              onPress={() => {
                setOpen(false);
                router.navigate({ pathname: '/tracking', params: { reportId: id } });
              }}
            >
              <Copy style={ui.link}>{message}</Copy>
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: { backgroundColor: colors.card, zIndex: 2 },
  inner: { paddingVertical: 8, paddingHorizontal: 16 },
  logo: { width: 110, height: 46, margin: 4 },
  bell: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
  dot: {
    position: 'absolute',
    width: 7,
    height: 7,
    top: 9,
    right: 10,
    backgroundColor: colors.brand,
    borderRadius: 4,
  },
  // Le panneau se superpose au contenu sans déplacer la page.
  panel: {
    position: 'absolute',
    top: '100%',
    left: 16,
    right: 16,
    padding: 12,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    boxShadow: '0 12px 40px rgba(0, 0, 0, 0.07)',
    elevation: 4,
  },
});

import type { PropsWithChildren } from 'react';
import { StyleSheet, Text, View } from 'react-native';

export const colors = {
  brand: '#FF0000',
  background: '#f3f6fa',
  card: '#ffffff',
  text: '#1b2733',
  muted: '#5b6b7a',
  ok: '#1e7d32',
  warn: '#b45309',
};

export function Card({ title, children }: PropsWithChildren<{ title: string }>) {
  return (
    <View style={styles.card}>
      <Text style={styles.title} role="heading" aria-level={2}>
        {title}
      </Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 16,
    gap: 8,
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.12)',
  },
  title: { fontSize: 18, fontWeight: '600', color: colors.text },
});

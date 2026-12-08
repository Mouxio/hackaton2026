import { useIsFocused } from 'expo-router';
import type { ComponentRef, PropsWithChildren, Ref } from 'react';
import { Platform, ScrollView, StyleSheet, Text, View, type TextProps } from 'react-native';

export const colors = {
  brand: '#FF0000',
  action: '#920024',
  background: '#F3F3F3',
  desktop: '#E5E5E5',
  card: '#FFFFFF',
  text: '#1E1E1E',
  muted: '#595959',
  border: '#D6D6D6',
  blue: '#0077A3',
  ok: '#175C49',
  okBackground: '#E8EFEB',
  warn: '#805000',
  warnBackground: '#FFF0D6',
  received: '#005675',
  receivedBackground: '#E4F2F7',
};

export const typography = Platform.OS === 'web' ? 'Verdana, Geneva, sans-serif' : 'sans-serif';

export const ui = StyleSheet.create({
  page: { padding: 16, gap: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  grow: { flex: 1, minWidth: 0 },
  between: { justifyContent: 'space-between' },
  header: { gap: 8 },
  card: { backgroundColor: colors.card, padding: 12, gap: 8 },
  button: { minHeight: 48, justifyContent: 'center' },
  pressed: { opacity: 0.72 },
  text: { fontFamily: typography, color: colors.text, fontSize: 13, lineHeight: 19 },
  title: { fontSize: 25, lineHeight: 30, letterSpacing: -0.8, fontWeight: '700' },
  heading: { fontSize: 16, lineHeight: 21, fontWeight: '700' },
  bold: { fontWeight: '700' },
  muted: { color: colors.muted },
  small: { fontSize: 11, lineHeight: 16 },
  link: { color: colors.action },
});

export function Copy({ style, ...props }: TextProps) {
  return <Text {...props} style={[ui.text, style]} />;
}

export function Page({
  children,
  scrollRef,
}: PropsWithChildren<{ scrollRef?: Ref<ComponentRef<typeof ScrollView>> }>) {
  const focused = useIsFocused();
  return (
    <ScrollView
      ref={scrollRef}
      aria-hidden={!focused}
      accessibilityElementsHidden={!focused}
      importantForAccessibility={focused ? 'auto' : 'no-hide-descendants'}
      style={!focused && { display: 'none' }}
      contentContainerStyle={ui.page}
      keyboardShouldPersistTaps="handled"
    >
      {children}
    </ScrollView>
  );
}

export function PageHeading({ title, intro }: { title: string; intro: string }) {
  return (
    <View style={ui.header}>
      <Copy role="heading" aria-level={1} style={ui.title}>
        {title}
      </Copy>
      <Copy style={ui.muted}>{intro}</Copy>
    </View>
  );
}

export function Card({ title, children }: PropsWithChildren<{ title: string }>) {
  return (
    <View style={ui.card}>
      <Copy style={ui.heading} role="heading" aria-level={2}>
        {title}
      </Copy>
      {children}
    </View>
  );
}

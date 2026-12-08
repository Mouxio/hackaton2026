import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Publications } from '../publications/Publications';
import { Icon } from '../../shared/Icon';
import { colors, Copy, Page, PageHeading, ui } from '../../shared/ui';
import { tips } from './data';

export function Prevention() {
  const [open, setOpen] = useState<Record<string, boolean>>({});

  return (
    <Page>
      <PageHeading title="Prévention" intro="Les bons réflexes du quotidien." />
      {tips.map((tip) => (
        <View key={tip.id} style={styles.card}>
          <Pressable
            accessibilityRole="button"
            aria-expanded={!!open[tip.id]}
            style={({ pressed }) => [ui.row, ui.card, pressed && ui.pressed]}
            onPress={() => setOpen((previous) => ({ ...previous, [tip.id]: !previous[tip.id] }))}
          >
            <View style={styles.icon}>
              <Icon name={tip.icon} color={colors.ok} />
            </View>
            <View style={ui.grow}>
              <Copy style={ui.bold}>{tip.title}</Copy>
              <Copy style={[ui.small, ui.muted]}>{tip.category}</Copy>
            </View>
            <View style={open[tip.id] && styles.rotated}>
              <Icon name="chevron-right" size={16} color={colors.muted} />
            </View>
          </Pressable>
          {open[tip.id] && <Copy style={styles.description}>{tip.description}</Copy>}
        </View>
      ))}
      <Publications />
    </Page>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.card },
  icon: { padding: 12, backgroundColor: colors.okBackground },
  rotated: { transform: [{ rotate: '90deg' }] },
  description: { paddingHorizontal: 12, paddingBottom: 12 },
});

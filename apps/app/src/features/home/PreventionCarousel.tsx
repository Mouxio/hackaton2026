import { useRef, useState, type ComponentRef } from 'react';
import { Platform, Pressable, ScrollView, View, type ViewStyle } from 'react-native';
import { Icon } from '../../shared/Icon';
import { colors, Copy, ui } from '../../shared/ui';
import { homeMetrics as metrics, homeStyles as styles } from './homeStyles';
import type { PreventionItem, PreventionSource } from './homeTypes';

type Props = {
  items: readonly PreventionItem[];
  status: PreventionSource['status'];
  width: number;
  compact: boolean;
  onSelect: (item: PreventionItem) => void;
};

const webSnap = { scrollSnapType: 'x mandatory', scrollPaddingLeft: metrics.gutter } as ViewStyle;
const webSnapCard = { scrollSnapAlign: 'start' } as ViewStyle;

export function PreventionCarousel({ items, status, width, compact, onSelect }: Props) {
  const scroller = useRef<ComponentRef<typeof ScrollView>>(null);
  const [active, setActive] = useState(0);
  const index = Math.min(active, Math.max(items.length - 1, 0));
  const multiple = items.length > 1;
  const cardWidth = Math.max(
    1,
    width - metrics.gutter - (multiple ? metrics.nextPeek : metrics.gutter),
  );
  const step = cardWidth + metrics.cardGap;

  function goTo(next: number) {
    scroller.current?.scrollTo({ x: next * step, animated: true });
    setActive(next);
  }

  return (
    <View style={[styles.prevention, compact && styles.preventionCompact]}>
      <Copy role="heading" aria-level={2} style={[styles.sectionTitle, styles.insetTitle]}>
        Prévention
      </Copy>
      {items.length > 0 ? (
        <>
          <View style={{ justifyContent: 'center' }}>
            <ScrollView
              ref={scroller}
              horizontal
              style={Platform.OS === 'web' && webSnap}
              contentContainerStyle={{
                paddingLeft: metrics.gutter,
                paddingRight: multiple ? width - metrics.gutter - cardWidth : metrics.gutter,
                gap: metrics.cardGap,
              }}
              showsHorizontalScrollIndicator={false}
              snapToInterval={step}
              decelerationRate="fast"
              scrollEnabled={multiple}
              scrollEventThrottle={32}
              onScroll={({ nativeEvent }) =>
                setActive(
                  Math.min(
                    items.length - 1,
                    Math.max(0, Math.round(nativeEvent.contentOffset.x / step)),
                  ),
                )
              }
              testID="prevention-carousel"
            >
              {items.map((item) => (
                <Pressable
                  key={item.id}
                  accessibilityRole="button"
                  accessibilityLabel={`${item.title}. ${item.summary ?? item.description}`}
                  onPress={() => onSelect(item)}
                  style={({ pressed }) => [
                    styles.card,
                    compact && styles.cardCompact,
                    { width: cardWidth },
                    Platform.OS === 'web' && webSnapCard,
                    pressed && ui.pressed,
                  ]}
                >
                  <Icon name={item.icon} size={metrics.cardIcon} color={colors.brand} />
                  <View style={ui.grow}>
                    <Copy style={styles.cardTitle}>{item.title}</Copy>
                    <Copy style={styles.cardDescription}>{item.summary ?? item.description}</Copy>
                  </View>
                </Pressable>
              ))}
            </ScrollView>
            {multiple && (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={
                  index === items.length - 1 ? 'Revenir à la première carte' : 'Carte suivante'
                }
                onPress={() => goTo((index + 1) % items.length)}
                style={({ pressed }) => [
                  styles.carouselArrow,
                  { left: metrics.gutter + cardWidth + metrics.cardGap / 2 - metrics.touch / 2 },
                  pressed && ui.pressed,
                ]}
              >
                <View style={styles.arrowDisc}>
                  <Icon name="chevron-right" size={metrics.chevron} />
                </View>
              </Pressable>
            )}
          </View>
          {multiple && (
            <View style={styles.pagination}>
              {items.map((item, position) => (
                <Pressable
                  key={item.id}
                  accessibilityRole="button"
                  accessibilityLabel={`Carte ${position + 1} sur ${items.length} : ${item.title}`}
                  aria-pressed={position === index}
                  onPress={() => goTo(position)}
                  style={({ pressed }) => [styles.dotButton, pressed && ui.pressed]}
                >
                  <View style={[styles.dot, position === index && styles.dotSelected]} />
                </Pressable>
              ))}
            </View>
          )}
        </>
      ) : (
        <Copy style={styles.insetTitle} accessibilityLiveRegion="polite">
          {status === 'loading'
            ? 'Chargement des conseils…'
            : status === 'error'
              ? 'Les conseils sont indisponibles.'
              : 'Aucun conseil disponible.'}
        </Copy>
      )}
    </View>
  );
}

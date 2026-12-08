import { useState } from 'react';
import { Image, Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { Icon } from '../../shared/Icon';
import { colors, Copy, ui } from '../../shared/ui';
import { homeMetrics as metrics, homeStyles as styles } from '../home/homeStyles';
import type { Publication, PublicationImage } from './types';

export function PublicationIllustration({
  image,
  style,
}: {
  image?: PublicationImage;
  style?: StyleProp<ViewStyle>;
}) {
  const [failedSource, setFailedSource] = useState<PublicationImage['source']>();
  return (
    <View style={[localStyles.illustration, style]} aria-hidden>
      {image && image.source !== failedSource ? (
        <Image
          source={image.source}
          style={localStyles.photo}
          resizeMode="cover"
          onError={() => setFailedSource(image.source)}
          accessible={false}
        />
      ) : (
        <Icon name="clipboard-list" color={colors.muted} />
      )}
    </View>
  );
}

export function PublicationItem({
  publication,
  imageWidth,
  compact = false,
  separator = false,
  onPress,
}: {
  publication: Publication;
  imageWidth: number;
  compact?: boolean;
  separator?: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${publication.category} : ${publication.title}`}
      onPress={onPress}
      style={({ pressed }) => [
        styles.newsRow,
        compact && styles.newsRowCompact,
        separator && styles.separator,
        pressed && ui.pressed,
      ]}
    >
      <PublicationIllustration
        image={publication.image}
        style={[styles.newsImage, { width: imageWidth }]}
      />
      <View style={ui.grow}>
        <Copy style={styles.category} numberOfLines={1}>
          {publication.category}
        </Copy>
        <Copy style={styles.newsTitle} numberOfLines={2}>
          {publication.title}
        </Copy>
      </View>
      <Icon name="chevron-right" size={metrics.chevron} />
    </Pressable>
  );
}

const localStyles = StyleSheet.create({
  illustration: {
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  photo: { position: 'absolute', width: '100%', height: '100%' },
});

import { View } from 'react-native';
import { Copy } from '../../shared/ui';
import { PublicationItem } from '../publications/PublicationItem';
import type { Publication, PublicationSource } from '../publications/types';
import { homeMetrics as metrics, homeStyles as styles } from './homeStyles';

type Props = {
  items: readonly Publication[];
  status: PublicationSource['status'];
  width: number;
  compact: boolean;
  onSelect: (id: string) => void;
};

export function NewsSection({ items, status, width, compact, onSelect }: Props) {
  const imageWidth = (width - metrics.gutter * 2) * metrics.imageWidthFraction;
  const emptyMessage = {
    loading: 'Chargement des actualités…',
    error: 'Les actualités sont indisponibles.',
    ready: 'Aucune actualité disponible.',
  };

  return (
    <View style={[styles.news, compact && styles.newsCompact]}>
      <Copy role="heading" aria-level={2} style={styles.sectionTitle}>
        Actualités
      </Copy>
      <View style={styles.newsList}>
        {items.map((item, index) => (
          <PublicationItem
            key={item.id}
            publication={item}
            imageWidth={imageWidth}
            compact={compact}
            separator={index < items.length - 1}
            onPress={() => onSelect(item.id)}
          />
        ))}
        {items.length === 0 && <Copy accessibilityLiveRegion="polite">{emptyMessage[status]}</Copy>}
      </View>
    </View>
  );
}

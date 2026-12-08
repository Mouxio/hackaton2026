import { Pressable, View } from 'react-native';
import { Icon } from '../../shared/Icon';
import { Panel } from '../../shared/Panel';
import { Copy, ui } from '../../shared/ui';
import { nurseColors } from '../nurse/nurseStyles';
import type { PreventionResource, ResourceGroup } from './data';
import { preventionStyles as styles } from './preventionStyles';

export function ResourceSection({
  group,
  compact,
  onSelect,
}: {
  group: ResourceGroup;
  compact: boolean;
  onSelect: (resource: PreventionResource) => void;
}) {
  return (
    <View style={[styles.group, compact && styles.groupCompact]}>
      <Copy
        role="heading"
        aria-level={2}
        style={[styles.groupTitle, compact && styles.groupTitleCompact]}
      >
        {group.title}
      </Copy>
      {group.resources.map((resource) => (
        <Pressable
          key={resource.id}
          accessibilityRole="button"
          onPress={() => onSelect(resource)}
          style={({ pressed }) => [styles.resource, pressed && ui.pressed]}
        >
          <Icon name={resource.icon} size={compact ? 24 : 27} color={nurseColors.red} />
          <Copy style={[ui.grow, styles.resourceTitle]}>{resource.title}</Copy>
          <Icon name="chevron-right" size={17} />
        </Pressable>
      ))}
    </View>
  );
}

export function ResourceDetail({
  resource,
  onClose,
}: {
  resource: PreventionResource;
  onClose: () => void;
}) {
  return (
    <Panel title={resource.title} onClose={onClose}>
      {resource.details.map((detail) => (
        <View key={detail.title}>
          <Copy role="heading" aria-level={3} style={ui.bold}>
            {detail.title}
          </Copy>
          <Copy>{detail.description}</Copy>
        </View>
      ))}
      <Copy style={ui.muted}>Fiches provisoires à valider avec les équipes compétentes.</Copy>
    </Panel>
  );
}

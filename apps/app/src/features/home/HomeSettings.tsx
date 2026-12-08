import { Pressable, View } from 'react-native';
import { Panel } from '../../shared/Panel';
import { Card, Copy, ui } from '../../shared/ui';
import { Diagnostics, type useInstallation } from '../hello/Diagnostics';
import { healthReminders } from '../prevention/data';
import { notifications } from '../reports/data';

export function HomeSettings({
  installation,
  onClose,
  onReport,
}: {
  installation: ReturnType<typeof useInstallation>;
  onClose: () => void;
  onReport: (id: string) => void;
}) {
  return (
    <Panel title="Paramètres" onClose={onClose}>
      <Copy role="heading" aria-level={3} style={ui.heading}>
        Installation et diagnostic
      </Copy>
      <Diagnostics installation={installation} />
      <Card title="Notifications">
        {notifications.map(({ id, message }) => (
          <Pressable
            key={id}
            accessibilityRole="button"
            style={ui.button}
            onPress={() => onReport(id)}
          >
            <Copy style={ui.link}>{message}</Copy>
          </Pressable>
        ))}
      </Card>
      <Card title="Rappels santé">
        {healthReminders.map((item) => (
          <View key={item.title}>
            <Copy style={ui.bold}>{item.title}</Copy>
            <Copy>{item.description}</Copy>
          </View>
        ))}
      </Card>
    </Panel>
  );
}

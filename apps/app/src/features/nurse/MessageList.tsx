import { useRef, type ComponentRef } from 'react';
import { ScrollView, View } from 'react-native';
import { Icon } from '../../shared/Icon';
import { Copy, ui } from '../../shared/ui';
import { nurseColors as colors, nurseStyles as styles } from './nurseStyles';
import type { NurseMessage } from './nurseTypes';

const timeFormat = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'short', timeStyle: 'short' });
const statuses = { sending: 'Envoi en cours', sent: 'Envoyé', error: 'Échec de l’envoi' };

function MessageBubble({ message }: { message: NurseMessage }) {
  const employee = message.role === 'employee';
  const date = new Date(message.sentAt);
  return (
    <View style={[styles.bubbleWrap, employee && styles.employee]}>
      <View style={[styles.bubble, employee && styles.employeeBubble]}>
        <Copy style={employee && styles.employeeText}>{message.text}</Copy>
      </View>
      <Copy style={styles.note}>
        {employee ? 'Vous' : 'Infirmière'}
        {!Number.isNaN(date.getTime()) ? ` · ${timeFormat.format(date)}` : ''}
        {employee ? ` · ${statuses[message.status]}` : ''}
      </Copy>
    </View>
  );
}

export function MessageList({
  messages,
  preview,
}: {
  messages: readonly NurseMessage[];
  preview: boolean;
}) {
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  return (
    <ScrollView
      ref={scroll}
      testID="nurse-history"
      accessibilityLabel="Historique des messages"
      style={styles.history}
      contentContainerStyle={styles.historyContent}
      onContentSizeChange={() => {
        if (messages.length) scroll.current?.scrollToEnd({ animated: false });
      }}
    >
      {messages.map((message) => (
        <MessageBubble key={message.id} message={message} />
      ))}
      {messages.length === 0 && (
        <View style={styles.empty}>
          <View style={styles.emptyIcon}>
            <Icon name="heart-pulse" color={colors.deep} size={26} />
          </View>
          <Copy style={[ui.heading, styles.emptyText]}>
            {preview
              ? 'La messagerie infirmière sera prochainement disponible.'
              : 'Aucun message dans cette conversation.'}
          </Copy>
          {preview && (
            <Copy style={[styles.note, styles.emptyText]}>
              Vous pourrez échanger directement avec une professionnelle de santé lorsque le service
              sera activé.
            </Copy>
          )}
        </View>
      )}
    </ScrollView>
  );
}

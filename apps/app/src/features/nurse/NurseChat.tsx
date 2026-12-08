import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, View } from 'react-native';
import { Icon } from '../../shared/Icon';
import { Panel } from '../../shared/Panel';
import { Copy, ui } from '../../shared/ui';
import { MessageComposer } from './MessageComposer';
import { MessageList } from './MessageList';
import { nurseColors as colors, nurseStyles as styles } from './nurseStyles';
import type { Conversation, NurseMessage, PrivacyMode } from './nurseTypes';

export function NurseChat({
  mode,
  conversation,
  messages,
  draft,
  sending,
  closing,
  canSend,
  canClose,
  error,
  onBack,
  onChange,
  onSend,
  onClose,
}: {
  mode: PrivacyMode;
  conversation?: Conversation;
  messages: readonly NurseMessage[];
  draft: string;
  sending: boolean;
  closing: boolean;
  canSend: boolean;
  canClose: boolean;
  error?: string;
  onBack: () => void;
  onChange: (value: string) => void;
  onSend: () => void;
  onClose: () => Promise<boolean>;
}) {
  const [menu, setMenu] = useState<'actions' | 'confirm'>();
  const anonymous = mode === 'anonymous';
  const preview = !conversation;
  const modeName = anonymous ? 'anonyme' : 'nominatif';
  return (
    <KeyboardAvoidingView
      style={styles.chat}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      testID="nurse-chat"
    >
      <View style={styles.chatHeader}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Retour aux ressources"
          onPress={onBack}
          style={styles.iconButton}
        >
          <Icon name="arrow-left" />
        </Pressable>
        <Icon name="nurse" color={colors.deep} size={31} />
        <View style={ui.grow}>
          <Copy role="heading" aria-level={1} style={styles.title}>
            L’infirmière
          </Copy>
          <Copy style={styles.note}>
            {preview ? 'Messagerie de santé · aperçu' : 'Messagerie de santé'}
          </Copy>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Options de conversation"
          accessibilityState={{ disabled: !canClose }}
          disabled={!canClose}
          onPress={() => setMenu('actions')}
          style={[styles.iconButton, !canClose && styles.disabled]}
        >
          <Icon name="more" />
        </Pressable>
      </View>
      <View style={[styles.privacy, !anonymous && styles.identified]}>
        <View style={ui.row}>
          <Icon name={anonymous ? 'eye-off' : 'person'} color={colors.deep} size={18} />
          <Copy style={[ui.grow, styles.privacyTitle]}>
            Mode {modeName} {preview ? 'sélectionné' : 'confirmé'}
          </Copy>
        </View>
        {preview && <Copy style={styles.note}>Aperçu uniquement · service inactif</Copy>}
      </View>
      <Copy style={styles.note}>En cas d’urgence sur le réseau, appelez le PCC.</Copy>
      {!!conversation?.unreadCount && (
        <Copy accessibilityLiveRegion="polite" style={styles.privacyTitle}>
          {conversation.unreadCount}{' '}
          {conversation.unreadCount === 1 ? 'réponse non lue' : 'réponses non lues'}
        </Copy>
      )}
      {conversation?.status === 'closed' && <Copy style={styles.note}>Conversation terminée.</Copy>}
      {error && !menu && (
        <Copy role="alert" style={styles.note}>
          {error}
        </Copy>
      )}
      <MessageList messages={messages} preview={preview} />
      <MessageComposer
        draft={draft}
        enabled={canSend}
        busy={sending}
        onChange={onChange}
        onSend={onSend}
      />
      {menu === 'actions' && (
        <Panel title="Options de conversation" onClose={() => setMenu(undefined)}>
          <Pressable accessibilityRole="button" style={ui.button} onPress={onBack}>
            <Copy>Revenir aux ressources</Copy>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            style={ui.button}
            onPress={() => setMenu('confirm')}
          >
            <Copy style={ui.link}>Terminer la conversation</Copy>
          </Pressable>
        </Panel>
      )}
      {menu === 'confirm' && (
        <Panel
          title="Terminer la conversation ?"
          onClose={() => {
            if (!closing) setMenu(undefined);
          }}
        >
          <Copy>L’envoi de nouveaux messages sera désactivé pour cette conversation.</Copy>
          {error && <Copy role="alert">{error}</Copy>}
          <Pressable
            accessibilityRole="button"
            disabled={closing}
            onPress={async () => {
              if (await onClose()) setMenu(undefined);
            }}
            style={styles.primary}
          >
            <Copy style={styles.primaryLabel}>{closing ? 'Clôture…' : 'Confirmer la clôture'}</Copy>
          </Pressable>
        </Panel>
      )}
    </KeyboardAvoidingView>
  );
}

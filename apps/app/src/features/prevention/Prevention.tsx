import { useEffect, useRef, useState } from 'react';
import { useIsFocused, useLocalSearchParams, useRouter } from 'expo-router';
import { BackHandler, ScrollView, useWindowDimensions, View } from 'react-native';
import { Copy } from '../../shared/ui';
import { NurseChat } from '../nurse/NurseChat';
import { useNurseConversation } from '../nurse/NurseConversationProvider';
import { PrivacyDialog } from '../nurse/PrivacyDialog';
import { resourceGroups, type PreventionResource } from './data';
import { NurseCard } from './NurseCard';
import { ResourceDetail, ResourceSection } from './Resources';
import { preventionMetrics as metrics, preventionStyles as styles } from './preventionStyles';

export function Prevention() {
  const nurse = useNurseConversation();
  const focused = useIsFocused();
  const router = useRouter();
  const { nurse: openPrivacy } = useLocalSearchParams<{ nurse?: string }>();
  const { fontScale } = useWindowDimensions();
  const [dimensions, setDimensions] = useState({ height: 0, width: 0 });
  const [resource, setResource] = useState<PreventionResource>();
  const [privacy, setPrivacy] = useState(false);
  const unread = useRef(0);
  const linkHandled = useRef(false);

  const chat = nurse.screen.kind !== 'resources' ? nurse.screen : undefined;
  const conversation = chat?.kind === 'conversation' ? chat.conversation : undefined;
  const mode = chat?.kind === 'preview' ? chat.mode : conversation?.privacyMode;
  const compact = dimensions.height < metrics.compactHeight;
  const fallback =
    dimensions.height < metrics.fallbackHeight ||
    dimensions.width < metrics.fallbackWidth ||
    fontScale > metrics.fallbackFontScale;

  useEffect(() => {
    if (openPrivacy !== '1') linkHandled.current = false;
    else if (focused && !linkHandled.current) {
      linkHandled.current = true;
      nurse.showResources();
      setPrivacy(true);
    }
  }, [focused, openPrivacy, nurse.showResources]);

  function dismissPrivacy() {
    setPrivacy(false);
    if (openPrivacy === '1') router.setParams({ nurse: undefined });
  }

  useEffect(() => {
    if (!focused || !chat) return;
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      nurse.showResources();
      return true;
    });
    return () => subscription.remove();
  }, [focused, chat, nurse.showResources]);

  useEffect(() => {
    if (!focused || !conversation || !nurse.capabilities.canMarkRead) {
      unread.current = 0;
      return;
    }
    if (conversation.unreadCount && unread.current !== conversation.unreadCount)
      void nurse.markAsRead();
    unread.current = conversation.unreadCount;
  }, [focused, conversation, nurse.capabilities.canMarkRead, nurse.markAsRead]);

  const resources = (
    <>
      <Copy role="heading" aria-level={1} style={[styles.title, compact && styles.titleCompact]}>
        Prévention
      </Copy>
      <NurseCard
        compact={compact}
        available={nurse.capabilities.available}
        loading={nurse.loadingCapabilities}
        resumable={nurse.resumable}
        unreadCount={nurse.unreadCount}
        onOpen={() => (nurse.resumable ? nurse.resume() : setPrivacy(true))}
      />
      {resourceGroups.map((group) => (
        <ResourceSection key={group.title} group={group} compact={compact} onSelect={setResource} />
      ))}
    </>
  );

  return (
    <View
      testID="prevention-screen"
      style={[styles.screen, !focused && { display: 'none' }]}
      aria-hidden={!focused}
      accessibilityElementsHidden={!focused}
      importantForAccessibility={focused ? 'auto' : 'no-hide-descendants'}
      onLayout={({ nativeEvent }) => setDimensions(nativeEvent.layout)}
    >
      {mode ? (
        <NurseChat
          mode={mode}
          conversation={conversation}
          messages={conversation ? nurse.messages : []}
          draft={nurse.draft}
          sending={nurse.operation === 'send'}
          closing={nurse.operation === 'close'}
          canSend={nurse.canSend}
          canClose={nurse.canClose}
          error={nurse.error}
          onBack={nurse.showResources}
          onChange={nurse.setDraft}
          onSend={nurse.send}
          onClose={nurse.close}
        />
      ) : fallback ? (
        <ScrollView contentContainerStyle={[styles.content, compact && styles.compact]}>
          {resources}
        </ScrollView>
      ) : (
        <View style={[styles.content, compact && styles.compact]}>{resources}</View>
      )}
      {focused && resource && (
        <ResourceDetail resource={resource} onClose={() => setResource(undefined)} />
      )}
      {focused && privacy && (
        <PrivacyDialog
          capabilities={nurse.capabilities}
          busy={nurse.loadingCapabilities || nurse.operation === 'start'}
          error={nurse.error}
          onConfirm={async (selection) => {
            if (await nurse.open(selection)) dismissPrivacy();
          }}
          onCancel={dismissPrivacy}
        />
      )}
    </View>
  );
}

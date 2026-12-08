import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type PropsWithChildren,
} from 'react';
import {
  confirmedPrivacyMatches,
  disabledNurseService,
  privacyAction,
  unavailableCapabilities,
} from './nurseService';
import type {
  Conversation,
  NurseMessage,
  NurseMessagingService,
  NurseScreenState,
  PrivacyMode,
} from './nurseTypes';

function useConversation(service: NurseMessagingService) {
  const [capabilities, setCapabilities] = useState(unavailableCapabilities);
  const [loadingCapabilities, setLoadingCapabilities] = useState(true);
  const [previewMode, setPreviewMode] = useState<PrivacyMode>();
  const [showChat, setShowChat] = useState(false);
  const [conversation, setConversation] = useState<Conversation>();
  const [messages, setMessages] = useState<NurseMessage[]>([]);
  const [draft, setDraft] = useState('');
  const [operation, setOperation] = useState<'start' | 'send' | 'close'>();
  const [error, setError] = useState<string>();
  const busy = useRef(false);
  const refreshVersion = useRef(0);

  useEffect(() => {
    let current = true;
    service
      .getCapabilities()
      .then((value) => {
        if (current) setCapabilities(value);
      })
      .catch(() => {
        if (current) setError('Les capacités de la messagerie sont indisponibles.');
      })
      .finally(() => {
        if (current) setLoadingCapabilities(false);
      });
    return () => {
      current = false;
    };
  }, [service]);

  async function run(kind: typeof operation, task: () => Promise<void>, failure: string) {
    if (busy.current) return false;
    busy.current = true;
    refreshVersion.current += 1;
    setOperation(kind);
    setError(undefined);
    try {
      await task();
      return true;
    } catch {
      setError(failure);
      return false;
    } finally {
      busy.current = false;
      setOperation(undefined);
    }
  }

  async function open(mode: PrivacyMode) {
    if (loadingCapabilities || busy.current) return false;
    if (conversation?.status === 'active') {
      setShowChat(true);
      return true;
    }
    const action = privacyAction(capabilities, mode);
    if (action === 'preview') {
      setPreviewMode(mode);
      setShowChat(true);
      return true;
    }
    if (action === 'unavailable') return false;
    return run(
      'start',
      async () => {
        const confirmed = await service.startConversation(mode);
        if (!confirmedPrivacyMatches(mode, confirmed.privacyMode))
          throw new Error('Mode non confirmé.');
        setPreviewMode(undefined);
        setConversation(confirmed);
        setMessages([]);
        setDraft('');
        setShowChat(true);
      },
      'Impossible d’ouvrir une conversation avec le mode choisi.',
    );
  }

  const id = conversation?.id;
  const refresh = useCallback(async () => {
    if (!capabilities.available || !id || busy.current) return;
    const version = ++refreshVersion.current;
    try {
      const [current, history] = await Promise.all([
        service.getConversation(id),
        service.getMessages(id),
      ]);
      if (version !== refreshVersion.current) return;
      if (current.privacyMode !== conversation?.privacyMode) {
        setError('Le mode confirmé a changé côté service. L’échange est suspendu.');
        setConversation((previous) => previous && { ...previous, status: 'closed' });
        return;
      }
      setConversation(current);
      setMessages(history);
    } catch {
      if (version === refreshVersion.current) setError('Impossible d’actualiser les messages.');
    }
  }, [capabilities.available, conversation?.privacyMode, id, service]);

  useEffect(() => {
    if (!capabilities.available || !id) return;
    const cleanup = service.subscribe?.(id, () => {
      void refresh();
    });
    void refresh();
    return () => {
      refreshVersion.current += 1;
      cleanup?.();
    };
  }, [capabilities.available, id, refresh, service]);

  const canSend =
    capabilities.available && capabilities.canSend && conversation?.status === 'active';
  const canClose =
    capabilities.available && capabilities.canClose && conversation?.status === 'active';

  async function send() {
    const text = draft.trim();
    if (!canSend || !id || !text) return;
    await run(
      'send',
      async () => {
        const sent = await service.sendMessage(id, text);
        setMessages((previous) => [...previous.filter((message) => message.id !== sent.id), sent]);
        setDraft((current) => (current.trim() === text ? '' : current));
      },
      'Le message n’a pas été envoyé. Vous pouvez réessayer.',
    );
    void refresh();
  }

  async function close() {
    if (!canClose || !id) return false;
    return run(
      'close',
      async () => {
        await service.closeConversation(id);
        setConversation(
          (previous) => previous && { ...previous, status: 'closed', unreadCount: 0 },
        );
        setDraft('');
      },
      'Impossible de terminer la conversation.',
    );
  }

  async function markAsRead() {
    if (!capabilities.available || !capabilities.canMarkRead || !id || !conversation?.unreadCount)
      return;
    try {
      const unreadCount = conversation.unreadCount;
      await service.markAsRead(id);
      setConversation((previous) =>
        previous?.id === id && previous.unreadCount === unreadCount
          ? { ...previous, unreadCount: 0 }
          : previous,
      );
    } catch {
      setError('Les réponses n’ont pas pu être marquées comme lues.');
    }
  }

  const showResources = useCallback(() => setShowChat(false), []);
  const resume = useCallback(() => setShowChat(true), []);

  let screen: NurseScreenState = { kind: 'resources' };
  if (showChat && previewMode) screen = { kind: 'preview', mode: previewMode };
  else if (showChat && conversation) screen = { kind: 'conversation', conversation };

  return {
    capabilities,
    loadingCapabilities,
    screen,
    messages,
    draft,
    operation,
    error,
    canSend,
    canClose,
    resumable: capabilities.available && conversation?.status === 'active',
    unreadCount: conversation?.unreadCount ?? 0,
    open,
    send,
    close,
    markAsRead,
    refresh,
    setDraft: (value: string) => {
      if (canSend) setDraft(value);
    },
    showResources,
    resume,
  };
}

const NurseContext = createContext<ReturnType<typeof useConversation> | null>(null);

export function NurseConversationProvider({
  service = disabledNurseService,
  children,
}: PropsWithChildren<{ service?: NurseMessagingService }>) {
  const state = useConversation(service);
  return <NurseContext.Provider value={state}>{children}</NurseContext.Provider>;
}

export function useNurseConversation() {
  const state = useContext(NurseContext);
  if (!state) throw new Error('NurseConversationProvider manquant');
  return state;
}

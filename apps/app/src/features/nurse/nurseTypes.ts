import type { PrivacyMode } from '../../shared/privacy';
export type { PrivacyMode } from '../../shared/privacy';

export type MessagingCapabilities = {
  available: boolean;
  privacyModes: readonly PrivacyMode[];
  canSend: boolean;
  canClose: boolean;
  canMarkRead: boolean;
};

export type Conversation = {
  id: string;
  privacyMode: PrivacyMode;
  status: 'active' | 'closed';
  unreadCount: number;
};

export type NurseMessage = {
  id: string;
  text: string;
  role: 'employee' | 'nurse';
  sentAt: string;
  status: 'sending' | 'sent' | 'error';
};

export interface NurseMessagingService {
  getCapabilities(): Promise<MessagingCapabilities>;
  startConversation(privacyMode: PrivacyMode): Promise<Conversation>;
  getConversation(id: string): Promise<Conversation>;
  getMessages(id: string): Promise<NurseMessage[]>;
  sendMessage(id: string, text: string): Promise<NurseMessage>;
  closeConversation(id: string): Promise<void>;
  markAsRead(id: string): Promise<void>;
  subscribe?(id: string, onChange: () => void): () => void;
}

export type NurseScreenState =
  | { kind: 'resources' }
  | { kind: 'preview'; mode: PrivacyMode }
  | { kind: 'conversation'; conversation: Conversation };

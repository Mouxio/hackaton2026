import type { MessagingCapabilities, NurseMessagingService, PrivacyMode } from './nurseTypes';

export const unavailableCapabilities: MessagingCapabilities = {
  available: false,
  privacyModes: [],
  canSend: false,
  canClose: false,
  canMarkRead: false,
};

export class NurseServiceUnavailable extends Error {
  constructor() {
    super('La messagerie infirmière est indisponible.');
    this.name = 'NurseServiceUnavailable';
  }
}

async function unavailable(): Promise<never> {
  throw new NurseServiceUnavailable();
}

export const disabledNurseService: NurseMessagingService = {
  async getCapabilities() {
    return unavailableCapabilities;
  },
  startConversation: unavailable,
  getConversation: unavailable,
  getMessages: unavailable,
  sendMessage: unavailable,
  closeConversation: unavailable,
  markAsRead: unavailable,
};

export function privacyOptions(capabilities: MessagingCapabilities): readonly PrivacyMode[] {
  return capabilities.available ? capabilities.privacyModes : ['anonymous', 'identified'];
}

export function privacyAction(capabilities: MessagingCapabilities, mode: PrivacyMode) {
  if (!capabilities.available) return 'preview';
  return capabilities.privacyModes.includes(mode) ? 'start' : 'unavailable';
}

export function confirmedPrivacyMatches(requested: PrivacyMode, confirmed: PrivacyMode) {
  return requested === confirmed;
}

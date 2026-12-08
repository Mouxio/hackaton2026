import { describe, expect, it } from 'vitest';
import {
  confirmedPrivacyMatches,
  disabledNurseService,
  NurseServiceUnavailable,
  privacyAction,
  privacyOptions,
  unavailableCapabilities,
} from './nurseService';

describe('capacités et confidentialité infirmières', () => {
  it('propose les deux sélections en aperçu uniquement, avec le mode anonyme en premier', async () => {
    const capabilities = await disabledNurseService.getCapabilities();
    expect(capabilities).toEqual({
      available: false,
      privacyModes: [],
      canSend: false,
      canClose: false,
      canMarkRead: false,
    });
    expect(privacyOptions(capabilities)).toEqual(['anonymous', 'identified']);
    expect(privacyAction(capabilities, 'anonymous')).toBe('preview');
    expect(privacyAction(capabilities, 'identified')).toBe('preview');
  });

  it('limite un service opérationnel aux modes déclarés et vérifie le mode confirmé', () => {
    const capabilities = {
      ...unavailableCapabilities,
      available: true,
      privacyModes: ['identified'] as const,
    };
    expect(privacyOptions(capabilities)).toEqual(['identified']);
    expect(privacyAction(capabilities, 'anonymous')).toBe('unavailable');
    expect(privacyAction(capabilities, 'identified')).toBe('start');
    expect(confirmedPrivacyMatches('anonymous', 'identified')).toBe(false);
    expect(confirmedPrivacyMatches('identified', 'identified')).toBe(true);
  });

  it('rejette chacune des opérations sensibles sans résultat simulé', async () => {
    const service = disabledNurseService;
    const attempts = [
      () => service.startConversation('anonymous'),
      () => service.startConversation('identified'),
      () => service.getConversation('example'),
      () => service.getMessages('example'),
      () => service.sendMessage('example', 'Exemple'),
      () => service.closeConversation('example'),
      () => service.markAsRead('example'),
    ];
    await Promise.all(
      attempts.map((attempt) => expect(attempt()).rejects.toBeInstanceOf(NurseServiceUnavailable)),
    );
  });
});

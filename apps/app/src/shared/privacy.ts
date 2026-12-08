export type PrivacyMode = 'anonymous' | 'identified';

export const privacyLabels = { anonymous: 'anonyme', identified: 'nominatif' };
export const privacyIcons = { anonymous: 'eye-off', identified: 'person' } as const;

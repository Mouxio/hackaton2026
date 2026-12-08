import type { ImageSourcePropType } from 'react-native';

export type PublicationImage = {
  source: ImageSourcePropType;
  presetId?: string;
};

export type IllustrationOption = {
  id: string;
  label: string;
  source: ImageSourcePropType;
};

export type PublicationFields = {
  title: string;
  category: string;
  content: string;
  date: string;
  author: string;
  image?: PublicationImage;
};

export type Publication = PublicationFields & { id: string; votes: number };

export type PublicationSource = {
  publications: readonly Publication[];
  status: 'loading' | 'ready' | 'error';
  simulated: boolean;
  canManage: boolean;
  illustrations: readonly IllustrationOption[];
  get: (id: string) => Publication | undefined;
  add: (fields: PublicationFields) => Promise<void>;
  update: (id: string, fields: PublicationFields) => Promise<void>;
  remove: (id: string) => Promise<void>;
};

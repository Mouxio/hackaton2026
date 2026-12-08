import type { PrivacyMode } from '../../shared/privacy';

export type EventNature = 'accident' | 'near-miss' | 'daily';
export type ReportCategoryId = 'safety' | 'vehicle' | 'infrastructure' | 'work' | 'idea';
export type Severity = 'low' | 'moderate' | 'high';
export type DangerStatus = 'unknown' | 'yes' | 'no';
export type ReportPair = { nature: EventNature; category: ReportCategoryId };
export type DraftKey = `${EventNature}:${ReportCategoryId}`;

export type ReportDraft = ReportPair & {
  privacy: PrivacyMode;
  title: string;
  context: string;
  description: string;
  severity?: Severity;
  danger?: DangerStatus;
};

export type ReportStatus = 'received' | 'progress' | 'resolved';
export type TimelineEntry = { title: string; date: string; description?: string };

export type Report = {
  id: string;
  category: ReportCategoryId;
  title: string;
  description: string;
  status: ReportStatus;
  service: string;
  timeline: TimelineEntry[];
  nature?: EventNature;
  requestedPrivacy?: PrivacyMode;
  confirmedPrivacy?: PrivacyMode;
  simulated?: boolean;
  context?: string;
  severity?: Severity;
  danger?: DangerStatus;
  date?: string;
};

export type ReportCapabilities = {
  available: boolean;
  privacyModes: readonly PrivacyMode[];
  anonymousTracking: boolean;
};

export type ReportSource = {
  reports: readonly Report[];
  status: 'loading' | 'ready' | 'error';
  simulated: boolean;
  capabilities: ReportCapabilities;
  get: (id: string) => Report | undefined;
  submit: (draft: ReportDraft) => Promise<Report>;
  refresh: () => Promise<void>;
};

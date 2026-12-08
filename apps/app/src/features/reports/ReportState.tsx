import { createContext, useContext, useReducer, useState, type PropsWithChildren } from 'react';
import { initialReports } from './data';
import { createDemoSubmit } from './demoReports';
import { reduceDrafts, type DraftAction, type Drafts } from './reportDrafts';
import type { ReportSource } from './reportTypes';

const ReportContext = createContext<ReportSource | null>(null);
const DraftContext = createContext<{
  drafts: Drafts;
  dispatch: (action: DraftAction) => void;
} | null>(null);

export function ReportProvider({ source, children }: PropsWithChildren<{ source: ReportSource }>) {
  const [drafts, dispatch] = useReducer(reduceDrafts, {});
  return (
    <ReportContext.Provider value={source}>
      <DraftContext.Provider value={{ drafts, dispatch }}>{children}</DraftContext.Provider>
    </ReportContext.Provider>
  );
}

export function LocalReportProvider({ children }: PropsWithChildren) {
  const [reports, setReports] = useState(initialReports);
  const [submit] = useState(() =>
    createDemoSubmit((report) => setReports((previous) => [report, ...previous])),
  );
  return (
    <ReportProvider
      source={{
        reports,
        status: 'ready',
        simulated: true,
        capabilities: {
          available: true,
          privacyModes: ['anonymous', 'identified'],
          anonymousTracking: true,
        },
        get: (id) => reports.find((report) => report.id === id),
        submit,
        refresh: async () => {},
      }}
    >
      {children}
    </ReportProvider>
  );
}

export function useReports() {
  const state = useContext(ReportContext);
  if (!state) throw new Error('ReportProvider manquant');
  return state;
}

export function useReportDrafts() {
  const state = useContext(DraftContext);
  if (!state) throw new Error('DraftContext manquant');
  return state;
}

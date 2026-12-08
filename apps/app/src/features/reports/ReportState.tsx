import { createContext, useContext, useState, type PropsWithChildren } from 'react';
import { initialReports, type Report } from './data';
import { createDemoReport, type ReportFields } from './demoReports';

type ReportState = {
  reports: Report[];
  submitReport: (fields: ReportFields) => Report;
};

const ReportContext = createContext<ReportState | null>(null);

export function ReportProvider({ children }: PropsWithChildren) {
  const [reports, setReports] = useState(initialReports);

  function submitReport(fields: ReportFields) {
    const report = createDemoReport(fields);
    setReports((previous) => [report, ...previous]);
    return report;
  }

  return (
    <ReportContext.Provider value={{ reports, submitReport }}>{children}</ReportContext.Provider>
  );
}

export function useReports() {
  const state = useContext(ReportContext);
  if (!state) throw new Error('ReportProvider manquant');
  return state;
}

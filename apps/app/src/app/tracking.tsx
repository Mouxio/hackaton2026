import { useLocalSearchParams } from 'expo-router';
import { Tracking } from '../features/reports/Tracking';

export default function TrackingRoute() {
  const { reportId, focusRequest, confirmation } = useLocalSearchParams<{
    reportId?: string;
    focusRequest?: string;
    confirmation?: string;
  }>();
  return (
    <Tracking
      key={`${reportId ?? ''}:${focusRequest ?? ''}`}
      reportId={reportId}
      confirmation={confirmation === '1'}
    />
  );
}

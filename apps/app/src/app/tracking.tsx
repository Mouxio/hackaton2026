import { useLocalSearchParams } from 'expo-router';
import { Tracking } from '../features/reports/Tracking';

export default function TrackingRoute() {
  const { reportId, confirmation } = useLocalSearchParams<{
    reportId?: string;
    confirmation?: string;
  }>();
  return <Tracking key={reportId} reportId={reportId} confirmation={confirmation === '1'} />;
}

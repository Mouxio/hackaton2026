import { Redirect } from 'expo-router';

export default function NurseRoute() {
  return <Redirect href={{ pathname: '/prevention', params: { nurse: '1' } }} />;
}

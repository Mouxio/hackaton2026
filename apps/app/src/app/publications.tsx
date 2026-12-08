import { useRouter } from 'expo-router';
import { Pressable } from 'react-native';
import { Publications } from '../features/publications/Publications';
import { Copy, Page, ui } from '../shared/ui';

export default function PublicationsRoute() {
  const router = useRouter();
  return (
    <Page>
      <Pressable accessibilityRole="button" onPress={() => router.navigate('/')} style={ui.button}>
        <Copy style={[ui.link, ui.bold]}>Retour à l’accueil</Copy>
      </Pressable>
      <Publications />
    </Page>
  );
}

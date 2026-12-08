import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Panel } from '../../shared/Panel';
import { Copy, ui } from '../../shared/ui';
import { PublicationDetail } from './PublicationDetail';
import { PublicationForm } from './PublicationForm';
import { PublicationItem } from './PublicationItem';
import { usePublications } from './PublicationState';
import { VoteButton } from './VoteButton';
import { useVotes } from './VoteState';
import { sortPublications, type PublicationOrder } from './votes';

type PanelState = { kind: 'new' } | { kind: 'detail' | 'edit'; id: string };

export function Publications() {
  const source = usePublications();
  const { votes } = useVotes();
  const [order, setOrder] = useState<PublicationOrder>('recent');
  const [panel, setPanel] = useState<PanelState | null>(null);
  const items = sortPublications(source.publications, order, votes);
  const selected = panel && panel.kind !== 'new' ? source.get(panel.id) : undefined;
  const close = () => setPanel(null);

  return (
    <View style={styles.list}>
      <Copy role="heading" aria-level={2} style={ui.heading}>
        {source.simulated ? 'Actualités de démonstration' : 'Actualités'}
      </Copy>
      {source.simulated && (
        <Copy style={ui.muted}>
          Les changements restent dans cette session et ne sont pas transmis au serveur.
        </Copy>
      )}
      {source.canManage && (
        <Pressable
          accessibilityRole="button"
          style={ui.button}
          onPress={() => setPanel({ kind: 'new' })}
        >
          <Copy style={[ui.bold, ui.link]}>Créer une publication</Copy>
        </Pressable>
      )}
      <View style={ui.row} accessibilityRole="radiogroup" accessibilityLabel="Trier les actualités">
        <Pressable
          accessibilityRole="radio"
          aria-checked={order === 'recent'}
          style={[ui.button, styles.sort]}
          onPress={() => setOrder('recent')}
        >
          <Copy style={[ui.link, order === 'recent' && ui.bold]}>Plus récentes</Copy>
        </Pressable>
        <Pressable
          accessibilityRole="radio"
          aria-checked={order === 'popular'}
          style={[ui.button, styles.sort]}
          onPress={() => setOrder('popular')}
        >
          <Copy style={[ui.link, order === 'popular' && ui.bold]}>Les plus soutenues</Copy>
        </Pressable>
      </View>
      {items.map((item) => (
        <View key={item.id} style={ui.card}>
          <PublicationItem
            publication={item}
            imageWidth={96}
            compact
            onPress={() => setPanel({ kind: 'detail', id: item.id })}
          />
          <VoteButton publication={item} />
        </View>
      ))}
      {items.length === 0 && (
        <Copy accessibilityLiveRegion="polite">
          {source.status === 'loading'
            ? 'Chargement des publications…'
            : source.status === 'error'
              ? 'Les publications sont indisponibles.'
              : 'Aucune publication.'}
        </Copy>
      )}
      {panel?.kind === 'detail' && selected && (
        <PublicationDetail
          key={selected.id}
          publication={selected}
          simulated={source.simulated}
          onClose={close}
          onEdit={source.canManage ? () => setPanel({ kind: 'edit', id: selected.id }) : undefined}
          onRemove={
            source.canManage
              ? async () => {
                  await source.remove(selected.id);
                  close();
                }
              : undefined
          }
        />
      )}
      {source.canManage && (panel?.kind === 'new' || (panel?.kind === 'edit' && selected)) && (
        <Panel
          title={selected ? 'Modifier la publication' : 'Créer une publication'}
          onClose={close}
        >
          <PublicationForm
            key={selected?.id ?? 'new'}
            initial={selected}
            simulated={source.simulated}
            illustrations={source.illustrations}
            onSubmit={async (fields) => {
              if (selected) await source.update(selected.id, fields);
              else await source.add(fields);
              close();
            }}
          />
        </Panel>
      )}
    </View>
  );
}

const styles = StyleSheet.create({ list: { gap: 8 }, sort: { paddingHorizontal: 6 } });

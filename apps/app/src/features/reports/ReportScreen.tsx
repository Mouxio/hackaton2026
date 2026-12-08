import { useEffect, useRef, useState, type ComponentRef } from 'react';
import { useIsFocused, useRouter } from 'expo-router';
import { Keyboard, ScrollView } from 'react-native';
import { PrivacyChoiceDialog } from '../../shared/PrivacyChoiceDialog';
import { Copy, ui } from '../../shared/ui';
import { draftKey } from './reportDrafts';
import { ReportForm } from './ReportForm';
import { ReportReceipt } from './ReportReceipt';
import { ReportSelection } from './ReportSelection';
import { useReportDrafts, useReports } from './ReportState';
import { createReportSubmitter } from './reportService';
import { reportMetrics, reportStyles as styles } from './reportStyles';
import type { EventNature, Report, ReportPair } from './reportTypes';

const labels = {
  anonymous: {
    title: 'Signalement anonyme',
    description: 'Mode prévu pour ne pas révéler votre identité au service destinataire.',
  },
  identified: {
    title: 'Signalement nominatif',
    description: 'Mode prévu pour permettre au service de vous identifier.',
  },
};

export function ReportScreen() {
  const router = useRouter();
  const focused = useIsFocused();
  const source = useReports();
  const { drafts, dispatch } = useReportDrafts();
  const [height, setHeight] = useState(0);
  const [nature, setNature] = useState<EventNature>();
  const [pair, setPair] = useState<ReportPair>();
  const [pendingPrivacy, setPendingPrivacy] = useState<ReportPair>();
  const [receipt, setReceipt] = useState<Report>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string>();
  const [submit] = useState(createReportSubmitter);
  const key = pair && draftKey(pair);
  const draft = key ? drafts[key] : undefined;
  const compact = height < reportMetrics.compactHeight;
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const step = receipt?.id ?? key;
  useEffect(() => {
    scroll.current?.scrollTo({ y: 0, animated: false });
  }, [step]);

  async function send() {
    if (!draft || !key || busy) return;
    Keyboard.dismiss();
    setBusy(true);
    setError(undefined);
    const result = await submit(source, draft);
    if (result.kind === 'busy') return;
    setBusy(false);
    if (result.kind === 'success') {
      dispatch({ kind: 'complete', key });
      setPair(undefined);
      setReceipt({
        ...result.report,
        requestedPrivacy: result.report.requestedPrivacy ?? draft.privacy,
        simulated: source.simulated,
      });
    } else {
      setError(result.message);
    }
  }

  return (
    <>
      <ScrollView
        ref={scroll}
        testID="report-screen"
        style={[styles.screen, !focused && { display: 'none' }]}
        aria-hidden={!focused}
        accessibilityElementsHidden={!focused}
        importantForAccessibility={focused ? 'auto' : 'no-hide-descendants'}
        contentContainerStyle={[styles.content, compact && styles.compact]}
        keyboardShouldPersistTaps="handled"
        onLayout={({ nativeEvent }) => setHeight(nativeEvent.layout.height)}
      >
        {receipt ? (
          <ReportReceipt
            report={receipt}
            trackingAllowed={
              (receipt.confirmedPrivacy ?? receipt.requestedPrivacy) !== 'anonymous' ||
              source.capabilities.anonymousTracking
            }
            onTracking={() =>
              router.navigate({
                pathname: '/tracking',
                params: { reportId: receipt.id, focusRequest: String(Date.now()) },
              })
            }
            onNew={() => {
              setReceipt(undefined);
              setNature(undefined);
            }}
          />
        ) : draft && pair && key ? (
          <ReportForm
            draft={draft}
            simulated={source.simulated}
            busy={busy}
            error={error}
            onBack={() => {
              Keyboard.dismiss();
              setPair(undefined);
              setError(undefined);
            }}
            onPrivacy={() => {
              Keyboard.dismiss();
              setPendingPrivacy(pair);
            }}
            onChange={(changes) => {
              setError(undefined);
              dispatch({ kind: 'change', key, changes });
            }}
            onSubmit={send}
          />
        ) : (
          <>
            {source.status === 'loading' && (
              <Copy accessibilityLiveRegion="polite">Chargement du service de signalement…</Copy>
            )}
            {(source.status === 'error' || !source.capabilities.available) && (
              <Copy role="alert" style={ui.link}>
                Le service de signalement est indisponible.
              </Copy>
            )}
            <ReportSelection
              nature={nature}
              compact={compact}
              simulated={source.simulated}
              available={
                source.status === 'ready' &&
                source.capabilities.available &&
                !!source.capabilities.privacyModes.length
              }
              onNature={setNature}
              onCategory={(category) => {
                if (nature) setPendingPrivacy({ nature, category });
              }}
            />
          </>
        )}
      </ScrollView>
      {focused && pendingPrivacy && (
        <PrivacyChoiceDialog
          title="Comment souhaitez-vous signaler ?"
          subtitle="Choisissez le mode de confidentialité avant de remplir votre signalement."
          modes={source.capabilities.privacyModes}
          labels={labels}
          initial={drafts[draftKey(pendingPrivacy)]?.privacy ?? 'anonymous'}
          notice={
            source.simulated
              ? 'Démonstration : les deux modes sont simulés. Aucune identité n’est collectée et aucune donnée n’est transmise. L’anonymat réel devra être garanti par le futur service.'
              : 'Le mode effectif sera confirmé par le service après enregistrement.'
          }
          confirmLabel={draft ? 'Confirmer le choix' : 'Continuer vers le formulaire'}
          onCancel={() => setPendingPrivacy(undefined)}
          onConfirm={(privacy) => {
            dispatch({ kind: 'confirmPrivacy', pair: pendingPrivacy, privacy });
            setPair(pendingPrivacy);
            setPendingPrivacy(undefined);
          }}
        />
      )}
    </>
  );
}

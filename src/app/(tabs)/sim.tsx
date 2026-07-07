import { useCallback, useState } from 'react';
import { Platform, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { FeedbackLog } from '@/components/sim-lab/feedback-log';
import { SimCardItem } from '@/components/sim-lab/sim-card-item';
import { Button } from '@/components/ui/button';
import { AppTextInput } from '@/components/ui/text-input';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import {
  checkEsimSupport,
  fetchSimCardsNative,
  fetchSimCardsWithPermission,
  formatSimError,
  getSimPlatformLabel,
  isSimModuleAvailable,
  requestSimPermissions,
  setupEsimProfile,
} from '@/services/sim-cards.service';
import type { SimCard, SimFeedbackEntry } from '@/types/sim-card';

function createFeedback(
  action: string,
  status: SimFeedbackEntry['status'],
  message: string,
  data?: unknown,
): SimFeedbackEntry {
  return {
    id: `${Date.now()}-${Math.random()}`,
    action,
    status,
    message,
    data,
    timestamp: new Date().toISOString(),
  };
}

export default function SimLabScreen() {
  const [entries, setEntries] = useState<SimFeedbackEntry[]>([]);
  const [simCards, setSimCards] = useState<SimCard[]>([]);
  const [esimSupported, setEsimSupported] = useState<boolean | null>(null);
  const [loadingAction, setLoadingAction] = useState<string | null>(null);
  const [esimAddress, setEsimAddress] = useState('');
  const [esimConfirmationCode, setEsimConfirmationCode] = useState('');

  const moduleAvailable = isSimModuleAvailable();

  const pushFeedback = useCallback((entry: SimFeedbackEntry) => {
    setEntries((current) => [entry, ...current].slice(0, 20));
  }, []);

  const runAction = useCallback(
    async (action: string, runner: () => Promise<unknown>) => {
      if (!moduleAvailable) {
        pushFeedback(
          createFeedback(
            action,
            'error',
            'Native module unavailable. Run `npx expo prebuild` and `npx expo run:android` (or iOS).',
          ),
        );
        return;
      }

      setLoadingAction(action);

      try {
        const result = await runner();
        pushFeedback(createFeedback(action, 'success', 'Completed successfully.', result));
        return result;
      } catch (error) {
        pushFeedback(createFeedback(action, 'error', formatSimError(error)));
      } finally {
        setLoadingAction(null);
      }
    },
    [moduleAvailable, pushFeedback],
  );

  async function handleGetSimCards() {
    const cards = await runAction('getSimCards', fetchSimCardsWithPermission);
    if (Array.isArray(cards)) {
      setSimCards(cards);
    }
  }

  async function handleGetSimCardsNative() {
    const cards = await runAction('getSimCardsNative', fetchSimCardsNative);
    if (Array.isArray(cards)) {
      setSimCards(cards);
    }
  }

  async function handleRequestPermissions() {
    await runAction('requestPermissions', requestSimPermissions);
  }

  async function handleCheckEsim() {
    const supported = await runAction('isEsimSupported', checkEsimSupport);
    if (typeof supported === 'boolean') {
      setEsimSupported(supported);
    }
  }

  async function handleSetupEsim() {
    if (!esimAddress.trim()) {
      pushFeedback(createFeedback('setupEsim', 'error', 'Address is required for eSIM setup.'));
      return;
    }

    await runAction('setupEsim', () =>
      setupEsimProfile({
        address: esimAddress.trim(),
        confirmationCode: esimConfirmationCode.trim() || undefined,
      }),
    );
  }

  function handleClearLog() {
    setEntries([]);
    pushFeedback(createFeedback('clearLog', 'info', 'Feedback log cleared.'));
  }

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scroll}>
          <ThemedText type="title" style={styles.title}>
            SIM Lab
          </ThemedText>
          <ThemedText themeColor="textSecondary">
            Playground for react-native-sim-cards-manager.
          </ThemedText>

          <ThemedView type="backgroundElement" style={styles.statusCard}>
            <ThemedText type="smallBold">Environment</ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              Platform: {getSimPlatformLabel()}
            </ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              Module: {moduleAvailable ? 'linked' : 'not linked'}
            </ThemedText>
            {esimSupported !== null ? (
              <ThemedText type="small" themeColor="textSecondary">
                eSIM supported: {esimSupported ? 'yes' : 'no'}
              </ThemedText>
            ) : null}
            {Platform.OS === 'web' ? (
              <ThemedText type="small" style={styles.warning}>
                Web does not support this native module.
              </ThemedText>
            ) : null}
          </ThemedView>

          <ThemedView style={styles.section}>
            <ThemedText type="smallBold">SIM cards</ThemedText>
            <Button
              label="getSimCards (with permission)"
              loading={loadingAction === 'getSimCards'}
              onPress={handleGetSimCards}
            />
            <Button
              label="getSimCardsNative"
              variant="secondary"
              loading={loadingAction === 'getSimCardsNative'}
              onPress={handleGetSimCardsNative}
            />
            <Button
              label="Request permissions only"
              variant="secondary"
              loading={loadingAction === 'requestPermissions'}
              onPress={handleRequestPermissions}
            />
          </ThemedView>

          <ThemedView style={styles.section}>
            <ThemedText type="smallBold">eSIM</ThemedText>
            <Button
              label="isEsimSupported"
              loading={loadingAction === 'isEsimSupported'}
              onPress={handleCheckEsim}
            />
            <AppTextInput
              value={esimAddress}
              onChangeText={setEsimAddress}
              placeholder="eSIM address (SM-DP+ server)"
            />
            <AppTextInput
              value={esimConfirmationCode}
              onChangeText={setEsimConfirmationCode}
              placeholder="Confirmation code (optional)"
            />
            <Button
              label="setupEsim"
              variant="secondary"
              loading={loadingAction === 'setupEsim'}
              onPress={handleSetupEsim}
            />
            <ThemedText type="small" themeColor="textSecondary">
              setupEsim needs real carrier provisioning data. Expect errors in a test environment.
            </ThemedText>
          </ThemedView>

          {simCards.length > 0 ? (
            <ThemedView style={styles.section}>
              <ThemedText type="smallBold">Detected SIM cards ({simCards.length})</ThemedText>
              {simCards.map((card, index) => (
                <SimCardItem key={`${card.subscriptionId ?? index}-${card.simSlotIndex ?? index}`} card={card} index={index} />
              ))}
            </ThemedView>
          ) : null}

          <ThemedView style={styles.section}>
            <ThemedView style={styles.logHeader}>
              <ThemedText type="smallBold">Feedback log</ThemedText>
              <Button label="Clear" variant="secondary" onPress={handleClearLog} />
            </ThemedView>
            <FeedbackLog entries={entries} />
          </ThemedView>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  scroll: {
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.six,
    paddingBottom: BottomTabInset + Spacing.six,
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    width: '100%',
    gap: Spacing.four,
  },
  title: {
    fontSize: 36,
    lineHeight: 40,
  },
  statusCard: {
    padding: Spacing.four,
    borderRadius: Spacing.three,
    gap: Spacing.one,
  },
  section: {
    gap: Spacing.two,
  },
  logHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.two,
  },
  warning: {
    color: '#e5484d',
  },
});

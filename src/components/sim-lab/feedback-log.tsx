import { StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import type { SimFeedbackEntry } from '@/types/sim-card';

type FeedbackLogProps = {
  entries: SimFeedbackEntry[];
};

export function FeedbackLog({ entries }: FeedbackLogProps) {
  if (entries.length === 0) {
    return (
      <ThemedView type="backgroundElement" style={styles.empty}>
        <ThemedText type="small" themeColor="textSecondary">
          Run an action to see feedback here.
        </ThemedText>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.list}>
      {entries.map((entry) => (
        <ThemedView key={entry.id} type="backgroundElement" style={styles.item}>
          <ThemedText type="smallBold">{entry.action}</ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            {new Date(entry.timestamp).toLocaleTimeString()} · {entry.status}
          </ThemedText>
          <ThemedText type="small">{entry.message}</ThemedText>
          {entry.data != null ? (
            <ThemedText type="code" style={styles.payload}>
              {JSON.stringify(entry.data, null, 2)}
            </ThemedText>
          ) : null}
        </ThemedView>
      ))}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  empty: {
    padding: Spacing.four,
    borderRadius: Spacing.three,
    alignItems: 'center',
  },
  list: {
    gap: Spacing.two,
  },
  item: {
    padding: Spacing.three,
    borderRadius: Spacing.three,
    gap: Spacing.one,
  },
  payload: {
    marginTop: Spacing.one,
  },
});

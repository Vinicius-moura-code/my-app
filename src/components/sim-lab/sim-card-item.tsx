import { StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import type { SimCard } from '@/types/sim-card';

type SimCardItemProps = {
  card: SimCard;
  index: number;
};

const FIELDS: (keyof SimCard)[] = [
  'carrierName',
  'displayName',
  'isoCountryCode',
  'mobileCountryCode',
  'mobileNetworkCode',
  'phoneNumber',
  'simSlotIndex',
  'subscriptionId',
  'simSerialNumber',
  'isNetworkRoaming',
  'isDataRoaming',
  'allowsVOIP',
];

export function SimCardItem({ card, index }: SimCardItemProps) {
  return (
    <ThemedView type="backgroundElement" style={styles.card}>
      <ThemedText type="smallBold">SIM {index + 1}</ThemedText>
      {FIELDS.map((field) => {
        const value = card[field];

        if (value === undefined || value === null || value === '') {
          return null;
        }

        return (
          <ThemedText key={field} type="small" themeColor="textSecondary">
            {field}: {String(value)}
          </ThemedText>
        );
      })}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: Spacing.three,
    borderRadius: Spacing.three,
    gap: Spacing.one,
  },
});

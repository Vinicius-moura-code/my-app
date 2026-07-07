import { ActivityIndicator, FlatList, Pressable, StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useGetCountries } from '@/hooks/queries/use-countries';

type CountryPickerProps = {
  value?: string;
  onChange: (countryCode: string) => void;
  error?: string;
};

export function CountryPicker({ value, onChange, error }: CountryPickerProps) {
  const { data: countries = [], isLoading, isError, refetch } = useGetCountries();

  if (isLoading) {
    return (
      <ThemedView style={styles.state}>
        <ActivityIndicator />
        <ThemedText type="small" themeColor="textSecondary">
          Loading countries...
        </ThemedText>
      </ThemedView>
    );
  }

  if (isError) {
    return (
      <ThemedView style={styles.state}>
        <ThemedText style={styles.error}>Could not load countries.</ThemedText>
        <Pressable onPress={() => refetch()}>
          <ThemedText type="link">Try again</ThemedText>
        </Pressable>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="small" themeColor="textSecondary">
        Country
      </ThemedText>
      <FlatList
        data={countries}
        keyExtractor={(item) => item.code}
        nestedScrollEnabled
        style={styles.list}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => {
          const selected = value === item.code;

          return (
            <Pressable onPress={() => onChange(item.code)}>
              <ThemedView
                type={selected ? 'backgroundSelected' : 'backgroundElement'}
                style={styles.item}>
                <ThemedText type="smallBold">
                  {item.emoji} {item.name}
                </ThemedText>
                <ThemedText type="small" themeColor="textSecondary">
                  {item.capital ? `Capital: ${item.capital}` : item.continent.name}
                </ThemedText>
              </ThemedView>
            </Pressable>
          );
        }}
      />
      {error ? <ThemedText style={styles.error}>{error}</ThemedText> : null}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.one,
  },
  list: {
    maxHeight: 220,
  },
  listContent: {
    gap: Spacing.two,
  },
  item: {
    padding: Spacing.three,
    borderRadius: Spacing.three,
    gap: Spacing.one,
  },
  state: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
    paddingVertical: Spacing.four,
  },
  error: {
    color: '#e5484d',
    fontSize: 13,
  },
});

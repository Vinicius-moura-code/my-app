import { router } from 'expo-router';
import { ActivityIndicator, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/button';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useGetProfile } from '@/hooks/queries/use-profile';
import { useAuth } from '@/hooks/use-auth';

export default function ProfileScreen() {
  const { logout } = useAuth();
  const { data: profile, isLoading, isError, refetch } = useGetProfile();

  function handleLogout() {
    logout();
    router.replace('/login');
  }

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ThemedText type="title">Profile</ThemedText>

        {isLoading ? (
          <ThemedView style={styles.state}>
            <ActivityIndicator />
          </ThemedView>
        ) : isError || !profile ? (
          <ThemedView style={styles.state}>
            <ThemedText themeColor="textSecondary">Could not load profile.</ThemedText>
            <Button label="Retry" variant="secondary" onPress={() => refetch()} />
          </ThemedView>
        ) : (
          <ThemedView type="backgroundElement" style={styles.card}>
            <ThemedText type="smallBold">{profile.name}</ThemedText>
            <ThemedText themeColor="textSecondary">{profile.email}</ThemedText>
            {profile.provider ? (
              <ThemedText type="small" themeColor="textSecondary">
                Signed in with {profile.provider}
              </ThemedText>
            ) : null}
          </ThemedView>
        )}

        <Button label="Sign out" variant="secondary" onPress={handleLogout} />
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
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.six,
    paddingBottom: BottomTabInset + Spacing.three,
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    width: '100%',
    gap: Spacing.three,
  },
  card: {
    padding: Spacing.four,
    borderRadius: Spacing.three,
    gap: Spacing.one,
  },
  state: {
    alignItems: 'center',
    gap: Spacing.two,
    paddingVertical: Spacing.four,
  },
});

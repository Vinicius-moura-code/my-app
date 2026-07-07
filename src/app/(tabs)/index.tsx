import { Link, router } from 'expo-router';
import { ActivityIndicator, FlatList, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/button';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useGetTasks } from '@/hooks/queries/use-tasks';

export default function HomeScreen() {
  const { data: tasks = [], isLoading, isError, refetch } = useGetTasks();

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ThemedView style={styles.header}>
          <ThemedText type="title" style={styles.title}>
            Tasks
          </ThemedText>
          <Button label="New task" onPress={() => router.push('/task/create')} />
        </ThemedView>

        {isLoading ? (
          <ThemedView style={styles.state}>
            <ActivityIndicator />
          </ThemedView>
        ) : isError ? (
          <ThemedView style={styles.state}>
            <ThemedText themeColor="textSecondary">Could not load tasks.</ThemedText>
            <Pressable onPress={() => refetch()}>
              <ThemedText type="link">Try again</ThemedText>
            </Pressable>
          </ThemedView>
        ) : tasks.length === 0 ? (
          <ThemedView style={styles.empty}>
            <ThemedText themeColor="textSecondary">No tasks yet.</ThemedText>
            <Link href="/task/create">
              <ThemedText type="link">Create your first task</ThemedText>
            </Link>
          </ThemedView>
        ) : (
          <FlatList
            data={tasks}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.list}
            renderItem={({ item }) => (
              <Pressable onPress={() => router.push(`/task/${item.id}`)}>
                <ThemedView type="backgroundElement" style={styles.taskCard}>
                  <ThemedText type="smallBold">{item.title}</ThemedText>
                  {item.country ? (
                    <ThemedText type="small" themeColor="textSecondary">
                      {item.country.emoji} {item.country.name}
                    </ThemedText>
                  ) : null}
                  {item.description ? (
                    <ThemedText type="small" themeColor="textSecondary" numberOfLines={2}>
                      {item.description}
                    </ThemedText>
                  ) : null}
                  {item.completed ? (
                    <ThemedText type="small" themeColor="textSecondary">
                      Completed
                    </ThemedText>
                  ) : null}
                </ThemedView>
              </Pressable>
            )}
          />
        )}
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
  header: {
    gap: Spacing.three,
  },
  title: {
    fontSize: 36,
    lineHeight: 40,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
  },
  state: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
  },
  list: {
    gap: Spacing.two,
    paddingBottom: Spacing.four,
  },
  taskCard: {
    padding: Spacing.four,
    borderRadius: Spacing.three,
    gap: Spacing.one,
  },
});

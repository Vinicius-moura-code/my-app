import { router, useLocalSearchParams } from 'expo-router';
import { ActivityIndicator, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/button';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useDeleteTask, useUpdateTask } from '@/hooks/mutations/use-task-mutations';
import { useGetTask } from '@/hooks/queries/use-tasks';

export default function TaskDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const taskId = String(id);
  const { data: task, isLoading } = useGetTask(taskId);
  const updateTask = useUpdateTask();
  const deleteTask = useDeleteTask();

  if (isLoading) {
    return (
      <ThemedView style={styles.container}>
        <SafeAreaView style={styles.state}>
          <ActivityIndicator />
        </SafeAreaView>
      </ThemedView>
    );
  }

  if (!task) {
    return (
      <ThemedView style={styles.container}>
        <SafeAreaView style={styles.content}>
          <ThemedText type="title">Task not found</ThemedText>
          <Button label="Go back" variant="secondary" onPress={() => router.back()} />
        </SafeAreaView>
      </ThemedView>
    );
  }

  const currentTask = task;

  function handleToggle() {
    updateTask.mutate({
      id: currentTask.id,
      input: { completed: !currentTask.completed },
    });
  }

  function handleDelete() {
    deleteTask.mutate(currentTask.id, {
      onSuccess: () => router.replace('/'),
    });
  }

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.content}>
        <ThemedText type="title">{currentTask.title}</ThemedText>
        {currentTask.description ? (
          <ThemedText themeColor="textSecondary">{currentTask.description}</ThemedText>
        ) : (
          <ThemedText themeColor="textSecondary">No description.</ThemedText>
        )}
        {currentTask.country ? (
          <ThemedView type="backgroundElement" style={styles.countryCard}>
            <ThemedText type="smallBold">
              {currentTask.country.emoji} {currentTask.country.name}
            </ThemedText>
            {currentTask.country.capital ? (
              <ThemedText type="small" themeColor="textSecondary">
                Capital: {currentTask.country.capital}
              </ThemedText>
            ) : null}
            {currentTask.country.continent ? (
              <ThemedText type="small" themeColor="textSecondary">
                Continent: {currentTask.country.continent}
              </ThemedText>
            ) : null}
            {currentTask.country.currency ? (
              <ThemedText type="small" themeColor="textSecondary">
                Currency: {currentTask.country.currency}
              </ThemedText>
            ) : null}
          </ThemedView>
        ) : null}
        <ThemedText type="small" themeColor="textSecondary">
          Status: {currentTask.completed ? 'Completed' : 'Pending'}
        </ThemedText>
        <ThemedView style={styles.actions}>
          <Button
            label={currentTask.completed ? 'Mark as pending' : 'Mark as completed'}
            loading={updateTask.isPending}
            onPress={handleToggle}
          />
          <Button
            label="Delete task"
            variant="secondary"
            loading={deleteTask.isPending}
            onPress={handleDelete}
          />
        </ThemedView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: Spacing.four,
    gap: Spacing.three,
  },
  state: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  countryCard: {
    padding: Spacing.four,
    borderRadius: Spacing.three,
    gap: Spacing.one,
  },
  actions: {
    gap: Spacing.two,
    marginTop: Spacing.two,
  },
});

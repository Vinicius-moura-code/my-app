import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/button';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useTaskStore } from '@/stores/task-store';

export default function TaskDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const task = useTaskStore((state) => state.getTaskById(String(id)));
  const toggleTask = useTaskStore((state) => state.toggleTask);
  const removeTask = useTaskStore((state) => state.removeTask);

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
    toggleTask(currentTask.id);
  }

  function handleDelete() {
    removeTask(currentTask.id);
    router.replace('/');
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
        <ThemedText type="small" themeColor="textSecondary">
          Status: {currentTask.completed ? 'Completed' : 'Pending'}
        </ThemedText>
        <ThemedView style={styles.actions}>
          <Button
            label={currentTask.completed ? 'Mark as pending' : 'Mark as completed'}
            onPress={handleToggle}
          />
          <Button label="Delete task" variant="secondary" onPress={handleDelete} />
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
  actions: {
    gap: Spacing.two,
    marginTop: Spacing.two,
  },
});

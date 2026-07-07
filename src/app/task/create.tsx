import { router } from 'expo-router';
import { useForm } from 'react-hook-form';
import { KeyboardAvoidingView, Platform, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { zodResolver } from '@hookform/resolvers/zod';

import { Button } from '@/components/ui/button';
import { FormField } from '@/components/ui/form-field';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useTaskStore } from '@/stores/task-store';
import { type CreateTaskFormValues, createTaskSchema, toCreateTaskInput } from '@/utils/validation/task.schema';

export default function CreateTaskScreen() {
  const addTask = useTaskStore((state) => state.addTask);
  const { control, handleSubmit, formState } = useForm<CreateTaskFormValues>({
    resolver: zodResolver(createTaskSchema),
    defaultValues: {
      title: '',
      description: '',
    },
  });

  const onSubmit = handleSubmit((values) => {
    const task = addTask(toCreateTaskInput(values));
    router.replace(`/task/${task.id}`);
  });

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.content}>
          <ThemedText type="title" style={styles.title}>
            Create task
          </ThemedText>
          <ThemedText themeColor="textSecondary">Add a new task to your list.</ThemedText>

          <ThemedView style={styles.form}>
            <FormField
              control={control}
              name="title"
              label="Title"
              placeholder="What needs to be done?"
              autoCapitalize="sentences"
            />
            <FormField
              control={control}
              name="description"
              label="Description"
              placeholder="Optional details"
              multiline
              numberOfLines={4}
              textAlignVertical="top"
              style={styles.descriptionInput}
            />
            <Button
              label="Save task"
              loading={formState.isSubmitting}
              onPress={onSubmit}
            />
          </ThemedView>
        </KeyboardAvoidingView>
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
  content: {
    flex: 1,
    padding: Spacing.four,
    gap: Spacing.three,
  },
  title: {
    fontSize: 36,
    lineHeight: 40,
  },
  form: {
    gap: Spacing.three,
    marginTop: Spacing.two,
  },
  descriptionInput: {
    minHeight: 120,
  },
});

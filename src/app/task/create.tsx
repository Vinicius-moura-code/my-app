import { router } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { zodResolver } from '@hookform/resolvers/zod';

import { CountryPicker } from '@/components/country-picker';
import { Button } from '@/components/ui/button';
import { FormField } from '@/components/ui/form-field';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useCreateTask } from '@/hooks/mutations/use-task-mutations';
import { useGetCountries } from '@/hooks/queries/use-countries';
import { toTaskCountry } from '@/services/graphql/countries.service';
import { type CreateTaskFormValues, createTaskSchema, toCreateTaskInput } from '@/utils/validation/task.schema';

export default function CreateTaskScreen() {
  const createTask = useCreateTask();
  const { data: countries = [] } = useGetCountries();
  const { control, handleSubmit } = useForm<CreateTaskFormValues>({
    resolver: zodResolver(createTaskSchema),
    defaultValues: {
      title: '',
      description: '',
      countryCode: '',
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    const country = countries.find((item) => item.code === values.countryCode);

    if (!country) {
      return;
    }

    const task = await createTask.mutateAsync(toCreateTaskInput(values, toTaskCountry(country)));
    router.replace(`/task/${task.id}`);
  });

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.flex}>
          <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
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
              <Controller
                control={control}
                name="countryCode"
                render={({ field: { onChange, value }, fieldState: { error } }) => (
                  <CountryPicker value={value} onChange={onChange} error={error?.message} />
                )}
              />
              <Button
                label="Save task"
                loading={createTask.isPending}
                onPress={onSubmit}
              />
            </ThemedView>
          </ScrollView>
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
  flex: {
    flex: 1,
  },
  content: {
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

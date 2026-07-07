import { Control, Controller, FieldPath, FieldValues } from 'react-hook-form';
import { StyleSheet, TextInputProps } from 'react-native';

import { AppTextInput } from '@/components/ui/text-input';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';

type FormFieldProps<T extends FieldValues> = {
  control: Control<T>;
  name: FieldPath<T>;
  label?: string;
} & TextInputProps;

export function FormField<T extends FieldValues>({
  control,
  name,
  label,
  ...inputProps
}: FormFieldProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
        <ThemedView style={styles.field}>
          {label ? (
            <ThemedText type="small" themeColor="textSecondary">
              {label}
            </ThemedText>
          ) : null}
          <AppTextInput
            value={value == null ? '' : String(value)}
            onChangeText={onChange}
            onBlur={onBlur}
            {...inputProps}
          />
          {error ? <ThemedText style={styles.error}>{error.message}</ThemedText> : null}
        </ThemedView>
      )}
    />
  );
}

const styles = StyleSheet.create({
  field: {
    gap: Spacing.one,
  },
  error: {
    color: '#e5484d',
    fontSize: 13,
  },
});

import { Link, router } from 'expo-router';
import { useForm } from 'react-hook-form';
import { KeyboardAvoidingView, Platform, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { zodResolver } from '@hookform/resolvers/zod';

import { Button } from '@/components/ui/button';
import { FormField } from '@/components/ui/form-field';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useAuth } from '@/hooks/use-auth';
import { type LoginFormValues, loginSchema } from '@/utils/validation/auth.schema';

export default function LoginScreen() {
  const { login, loginWithProvider, isLoading, error, clearError } = useAuth();
  const { control, handleSubmit } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: 'demo@app.com',
      password: '123456',
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    clearError();
    const success = await login(values);
    if (success) {
      router.replace('/');
    }
  });

  async function handleOAuth(provider: 'google' | 'github' | 'apple') {
    clearError();
    const success = await loginWithProvider(provider);
    if (success) {
      router.replace('/');
    }
  }

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.content}>
          <ThemedText type="title" style={styles.title}>
            Welcome back
          </ThemedText>
          <ThemedText themeColor="textSecondary">Sign in to continue.</ThemedText>

          <ThemedView style={styles.form}>
            <FormField
              control={control}
              name="email"
              label="Email"
              placeholder="Email"
              keyboardType="email-address"
              autoComplete="email"
            />
            <FormField
              control={control}
              name="password"
              label="Password"
              placeholder="Password"
              secureTextEntry
              autoComplete="password"
            />
            {error ? <ThemedText style={styles.error}>{error}</ThemedText> : null}
            <Button label="Sign in" loading={isLoading} onPress={onSubmit} />
          </ThemedView>

          <ThemedView style={styles.oauth}>
            <ThemedText type="small" themeColor="textSecondary">
              Or continue with
            </ThemedText>
            <Button
              label="Google"
              variant="secondary"
              loading={isLoading}
              onPress={() => handleOAuth('google')}
            />
            <Button
              label="GitHub"
              variant="secondary"
              loading={isLoading}
              onPress={() => handleOAuth('github')}
            />
          </ThemedView>

          <Link href="/register" style={styles.link}>
            <ThemedText type="link">Create an account</ThemedText>
          </Link>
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
    justifyContent: 'center',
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
  oauth: {
    gap: Spacing.two,
    marginTop: Spacing.two,
  },
  error: {
    color: '#e5484d',
  },
  link: {
    alignSelf: 'center',
    marginTop: Spacing.two,
  },
});

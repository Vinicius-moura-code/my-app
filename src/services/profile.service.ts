import { useAuthStore } from '@/stores/auth-store';
import type { User } from '@/types/auth';

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getProfile(): Promise<User> {
  await delay(200);

  const { token, user } = useAuthStore.getState();

  if (!token || !user) {
    throw new Error('Not authenticated.');
  }

  return user;
}

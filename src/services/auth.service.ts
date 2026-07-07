import type {
  AuthSession,
  LoginCredentials,
  OAuthProvider,
  RegisterCredentials,
} from '@/types/auth';

const MOCK_DELAY_MS = 800;

const MOCK_USERS: Record<string, { password: string; user: AuthSession['user'] }> = {
  'demo@app.com': {
    password: '123456',
    user: {
      id: 'user-demo',
      name: 'Demo User',
      email: 'demo@app.com',
      provider: 'email',
    },
  },
};

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function createMockToken(prefix: string) {
  return `mock_${prefix}_${Date.now()}`;
}

function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

export class AuthServiceError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'AuthServiceError';
  }
}

export async function loginWithCredentials(credentials: LoginCredentials): Promise<AuthSession> {
  await delay(MOCK_DELAY_MS);

  const email = normalizeEmail(credentials.email);
  const account = MOCK_USERS[email];

  if (!account || account.password !== credentials.password) {
    throw new AuthServiceError('Invalid email or password.');
  }

  return {
    token: createMockToken('email'),
    user: account.user,
  };
}

export async function registerWithCredentials(
  credentials: RegisterCredentials,
): Promise<AuthSession> {
  await delay(MOCK_DELAY_MS);

  const email = normalizeEmail(credentials.email);

  if (MOCK_USERS[email]) {
    throw new AuthServiceError('An account with this email already exists.');
  }

  if (credentials.password.length < 6) {
    throw new AuthServiceError('Password must be at least 6 characters.');
  }

  const user = {
    id: `user-${Date.now()}`,
    name: credentials.name.trim(),
    email,
    provider: 'email' as const,
  };

  MOCK_USERS[email] = {
    password: credentials.password,
    user,
  };

  return {
    token: createMockToken('email'),
    user,
  };
}

export async function loginWithOAuth(provider: OAuthProvider): Promise<AuthSession> {
  await delay(MOCK_DELAY_MS);

  const providerLabels: Record<OAuthProvider, string> = {
    google: 'Google User',
    github: 'GitHub User',
    apple: 'Apple User',
  };

  return {
    token: createMockToken(provider),
    user: {
      id: `${provider}-${Date.now()}`,
      name: providerLabels[provider],
      email: `${provider}@mock.oauth`,
      avatarUrl: undefined,
      provider,
    },
  };
}

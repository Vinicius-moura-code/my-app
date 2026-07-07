export type OAuthProvider = 'google' | 'github' | 'apple';

export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  provider?: OAuthProvider | 'email';
};

export type AuthSession = {
  token: string;
  user: User;
};

export type LoginCredentials = {
  email: string;
  password: string;
};

export type RegisterCredentials = LoginCredentials & {
  name: string;
};

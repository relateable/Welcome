import { apiRequest } from '@/services/apiClient';

import type { AuthResponse, LoginCredentials } from './types';

export function login(credentials: LoginCredentials) {
  return apiRequest<AuthResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  });
}

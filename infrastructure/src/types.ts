export interface Credentials {
  login: string;
  password: string;
}

export interface ValidationResult {
  valid: boolean;
  message: string;
}

export interface SessionData {
  login: string;
  remember: boolean;
  savedAt: string;
}

export interface StorageAdapter {
  get(key: string): string | null;
  set(key: string, value: string): void;
  remove(key: string): void;
}

export type StatusType = 'info' | 'success' | 'error';
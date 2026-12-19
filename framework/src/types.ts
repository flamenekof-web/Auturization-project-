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
  token: string;
  remember: boolean;
  savedAt: string;
}

export type StatusType = 'info' | 'success' | 'error';
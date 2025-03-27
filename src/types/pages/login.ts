export type LoginResultData = {
  error: string;
  isLoading: boolean;
  onLogin: (email: string, password: string) => Promise<void>;
  intendedUrl?: string;
};

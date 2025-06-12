export type LoginResultData = {
  isLoading: boolean;
  onLogin: (email: string, password: string) => Promise<void>;
  data: LoginFormData;
  errors: LoginFormData;
  isSubmitDisabled: boolean;
  onInputChange: (value: string, name?: string) => void;
  onInputBlur: (value: string, name: string) => void;
};

export type LoginFormData = {
  email: string;
  password: string;
};

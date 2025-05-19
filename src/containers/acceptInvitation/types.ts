export type AcceptInvitationResultData = {
  email: string;
  onAcceptInvitation: (name: string, password: string, repeatPassword: string) => Promise<void>;
  errors: SignupFormData;
  showPassword: boolean;
  showRepeatPassword: boolean;
  onShowPasswordClick: () => void;
  onShowRepeatPasswordClick: () => void;
  isSubmitDisabled: boolean;
  onInputChange: (value: string, name?: string) => void;
  data: SignupFormData;
};

export type SignupFormData = {
  name: string;
  password: string;
  repeatPassword: string;
};

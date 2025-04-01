import {CustomUser} from '../../types/user';

export type UserSettingsResultData = {
  onNameChange: (name: string) => Promise<void>;
  onEmailChange: (email: string) => Promise<void>;
  onPhoneChange: (phone: string) => Promise<void>;
  onPasswordChange: (password: string, newPassword: string, repeatPassword: string) => Promise<void>;
  user?: CustomUser;
};

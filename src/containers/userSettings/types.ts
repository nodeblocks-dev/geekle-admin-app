import {CustomUser} from '../../types/user';

export type UserSettingsData = {
  onPasswordChange: (password: string, newPassword: string, repeatPassword: string) => Promise<void>;
  user: CustomUser;
  isModalOpen: ModalType | undefined;
  showPassword: boolean;
  setShowPassword: (showPassword: boolean) => void;
  showNewPassword: boolean;
  setShowNewPassword: (showNewPassword: boolean) => void;
  showRepeatPassword: boolean;
  setShowRepeatPassword: (showRepeatPassword: boolean) => void;
  modalValue: string;
  onSubmitCommonField: (value: string) => void;
  handleCloseModal: () => void;
  handleOpenModal: (modalType: ModalType) => void;
};

export type ModalType = 'name' | 'password' | 'email' | 'phone';

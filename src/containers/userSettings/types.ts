import { CustomUser } from "../../types/user";

export type UserSettingsData = {
  onPasswordChange: (
    password: string,
    newPassword: string,
    repeatPassword: string
  ) => Promise<void>;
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
  onInputChange: (name: UserSettingField) => (value: string) => void;
  errors: Record<UserSettingField, string>;
  data: Record<UserSettingField, string>;
};

export type ModalType = "name" | "password" | "email" | "phone";

export type UserSettingFields = {
  name: string;
  email: string;
  phone: string;
  password: string;
  newPassword: string;
  repeatPassword: string;
};

export type UserSettingField = keyof UserSettingFields;

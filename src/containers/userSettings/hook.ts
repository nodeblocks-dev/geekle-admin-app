import {useState} from 'react';

import {errorMessages, successMessages} from '../../constants';
import {AppMiddleware, AppState} from '../../types/common';
import {CustomUser} from '../../types/user';
import {getErrorMessage} from '../../utils/common';
import {PasswordValidator} from '../../utils/validation/passwordValidator';
import {StringValidator} from '../../utils/validation/stringValidator';
import {ResultRender} from '../types';
import {ModalType, UserSettingsData} from './types';

export const useUserSettingsPage = (
  state: AppState,
  middleware: AppMiddleware,
  toast: {success: (message: string) => void; error: (message: string) => void},
): ResultRender<UserSettingsData> => {
  const [isModalOpen, setIsModalOpen] = useState<ModalType | undefined>(undefined);
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showRepeatPassword, setShowRepeatPassword] = useState(false);
  const [modalValue, setModalValue] = useState('');

  const user = state.loggedInUser;
  if (!user) {
    return {
      type: 'render',
      data: {
        user: undefined as unknown as CustomUser,
        onPasswordChange: async () => {},
        isModalOpen: undefined,
        showPassword: false,
        setShowPassword: () => {},
        showNewPassword: false,
        setShowNewPassword: () => {},
        showRepeatPassword: false,
        setShowRepeatPassword: () => {},
        modalValue: '',
        onSubmitCommonField: () => {},
        handleCloseModal: () => {},
        handleOpenModal: () => {},
      },
    };
  }

  const onSubmitCommonField = (value: string) => {
    if (isModalOpen === 'name') {
      onNameChange(value);
    } else if (isModalOpen === 'email') {
      onEmailChange(value);
    } else if (isModalOpen === 'phone') {
      onPhoneChange(value);
    }
  };

  const handleOpenModal = (modalType: ModalType) => {
    if (modalType === 'phone') setModalValue(user.phoneNumber ?? '');
    if (modalType === 'email') setModalValue(user.email ?? '');
    if (modalType === 'name') setModalValue(user.name ?? '');
    setIsModalOpen(modalType);
  };

  const handleCloseModal = () => {
    setShowPassword(false);
    setShowNewPassword(false);
    setShowRepeatPassword(false);
    setIsModalOpen(undefined);
  };

  const onNameChange = async (name: string) => {
    const res = await middleware.onUpdateUser({
      name: name,
    });
    if (res) {
      toast.success(successMessages.NAME_CHANGED);
    } else {
      toast.error(getErrorMessage(state.errors));
    }
  };

  const onEmailChange = async (email: string) => {
    const res = await middleware.onChangeEmail(email);
    if (res) {
      toast.success(successMessages.EMAIL_CHANGED);
    } else {
      toast.error(getErrorMessage(state.errors));
    }
  };

  const onPhoneChange = async (phone: string) => {
    const phoneValidationResult = new StringValidator({
      minLength: 6,
      maxLength: 15,
      regex: /^(0[789]0-?\d{4}-?\d{4}|0[1-9]\d{0,3}-?\d{2,4}-?\d{4}|\+81-?\d{1,4}-?\d{2,4}-?\d{4})$/,
    }).validate(phone);
    if (!phoneValidationResult.isValid) {
      toast.error(phoneValidationResult.errors[0]);
      return;
    }

    const res = await middleware.onUpdateUser({
      phoneNumber: phone,
    });
    if (res) {
      toast.success(successMessages.PHONE_CHANGED);
    } else {
      toast.error(getErrorMessage(state.errors));
    }
  };

  const onPasswordChange = async (password: string, newPassword: string, repeatPassword: string) => {
    const passwordValidationResult = new PasswordValidator(repeatPassword).validate(newPassword);
    if (!passwordValidationResult.isValid) {
      toast.error(passwordValidationResult.errors[0] || '');
      return;
    }

    const res = await middleware.onChangePassword({
      newPassword,
      password,
      id: user.id,
    });
    if (res) {
      toast.success(successMessages.PASSWORD_CHANGED);
    } else {
      // TODO: set correct error after backend fix to return update password result
      toast.error(errorMessages.ERROR_PASSWORD_CHANGE);
    }
  };

  return {
    type: 'render',
    data: {
      user,
      onPasswordChange,
      isModalOpen,
      showPassword,
      setShowPassword,
      showNewPassword,
      setShowNewPassword,
      showRepeatPassword,
      setShowRepeatPassword,
      modalValue,
      onSubmitCommonField,
      handleCloseModal,
      handleOpenModal,
    },
  };
};

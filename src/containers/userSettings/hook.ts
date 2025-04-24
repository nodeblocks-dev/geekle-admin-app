import {errorMessages, successMessages} from '../../constants';
import {AppMiddleware, AppState} from '../../types/common';
import {getErrorMessage} from '../../utils/common';
import {PasswordValidator} from '../../utils/validation/passwordValidator';
import {StringValidator} from '../../utils/validation/stringValidator';
import {ResultRender} from '../types';
import {UserSettingsResultData} from './types';

export const useUserSettingsPage = (
  state: AppState,
  middleware: AppMiddleware,
  toast: {success: (message: string) => void; error: (message: string) => void},
): ResultRender<UserSettingsResultData> => {
  const user = state.loggedInUser;
  if (!user) {
    return {
      type: 'render',
      data: {
        // TODO: Remove `|| undefined` if ` | null` is removed from AppState.user type.
        user: user || undefined,
        onNameChange: async () => {},
        onEmailChange: async () => {},
        onPhoneChange: async () => {},
        onPasswordChange: async () => {},
      },
    };
  }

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
      onNameChange,
      onEmailChange,
      onPhoneChange,
      onPasswordChange,
    },
  };
};

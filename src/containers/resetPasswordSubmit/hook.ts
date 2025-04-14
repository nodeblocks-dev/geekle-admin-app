import {errorMessages} from '../../constants';
import {AppMiddleware, AppState} from '../../types';
import {Routes} from '../../types/common';
import {getErrorMessage} from '../../utils/common';
import {PasswordValidator} from '../../utils/validation/passwordValidator';
import {ResultRender} from '../types';
import {ResetPasswordSubmitResultData} from './types';

export const useResetPasswordSubmitPage = (
  state: AppState,
  middleware: AppMiddleware,
  routes: Routes,
  toast: {error: (message: string) => void},
): ResultRender<ResetPasswordSubmitResultData> => {
  const onSubmitResetPassword = async (password: string, repeatPassword: string) => {
    if (!password || !repeatPassword) {
      toast.error(errorMessages.ALL_FIELDS_REQUIRED);
      return;
    }
    const passwordValidationResult = new PasswordValidator(repeatPassword).validate(password);
    if (!passwordValidationResult.isValid) {
      toast.error(passwordValidationResult.errors[0]);
      return;
    }
    const res = await middleware.onResetPasswordSubmit({
      password,
      token: state.resetPasswordToken,
    });
    if (res.ok) {
      middleware.redirect(routes.resetPasswordSuccess);
    } else {
      // @ts-expect-error backend returns wrong type
      // TODO: fix this after the error is fixed
      toast.error(getErrorMessage([res.error.response.data]));
    }
  };

  return {
    type: 'render',
    data: {
      onSubmitResetPassword,
    },
  };
};

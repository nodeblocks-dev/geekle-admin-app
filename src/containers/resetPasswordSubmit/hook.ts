import {errorMessages} from '../../constants';
import {routes} from '../../routes';
import {AppMiddleware, AppState, Toast} from '../../types/common';
import {getErrorMessage} from '../../utils/common';
import {PasswordValidator} from '../../utils/validation/passwordValidator';
import {ResultRender} from '../types';
import {ResetPasswordSubmitResultData} from './types';

export const useResetPasswordSubmitPage = (
  state: AppState,
  middleware: AppMiddleware,
  toast: Toast,
): ResultRender<ResetPasswordSubmitResultData> => {
  const searchParams = new URLSearchParams(window.location.search);
  const email = (searchParams.get('email') || '').replace(' ', '+');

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
      await middleware.onActionLogin({email, password});
      middleware.onSuccessLogin(routes.resetPasswordSuccess);
    } else {
      toast.error(getErrorMessage(res.error));
    }
  };

  return {
    type: 'render',
    data: {
      onSubmitResetPassword,
    },
  };
};

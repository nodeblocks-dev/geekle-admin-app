import {errorMessages} from '../../../constants';
import {AppMiddleware, AppState} from '../../../types';
import {Routes} from '../../../types/common';
import {ResultRender} from '../../../types/pages';
import {ResetPasswordSubmitResultData} from '../../../types/pages/resetPasswordSubmit';
import {getErrorMessage} from '../../../utils/common';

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
    if (password !== repeatPassword) {
      toast.error(errorMessages.PASSWORD_NOT_MATCH);
      return;
    }
    const res = await middleware.onResetPasswordSubmit({
      password,
      token: state.resetPasswordToken,
    });
    if (res) {
      middleware.redirect(routes.resetPasswordSuccess);
    } else {
      toast.error(getErrorMessage(state.errors));
    }
  };

  return {
    type: 'render',
    data: {
      onSubmitResetPassword,
    },
  };
};

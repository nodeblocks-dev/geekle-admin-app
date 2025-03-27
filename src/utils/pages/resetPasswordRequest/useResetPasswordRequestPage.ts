import {successMessages} from '../../../constants';
import {AppMiddleware, AppState} from '../../../types';
import {Routes} from '../../../types/common';
import {ResultRender} from '../../../types/pages';
import {ResetPasswordRequestResultData} from '../../../types/pages/resetPasswordRequest';
import {getErrorMessage} from '../../../utils/common';

export const useResetPasswordRequestPage = (
  state: AppState,
  middleware: AppMiddleware,
  routes: Routes,
  toast: {success: (message: string) => void; error: (message: string) => void},
): ResultRender<ResetPasswordRequestResultData> => {
  const onResetPassword = async (email: string) => {
    const res = await middleware.onRequestPasswordChange(email);
    if (res) {
      toast.success(successMessages.PASSWORD_RESET_REQUESTED);
      middleware.redirect(routes.login);
    } else {
      toast.error(getErrorMessage(state.errors));
    }
  };

  return {
    type: 'render',
    data: {
      onResetPassword,
    },
  };
};

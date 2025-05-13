import {successMessages} from '../../constants';
import {routes} from '../../routes';
import {AppMiddleware, Toast} from '../../types/common';
import {getErrorMessage} from '../../utils/common';
import {ResultRender} from '../types';
import {ResetPasswordRequestResultData} from './types';

export const useResetPasswordRequestPage = (
  middleware: AppMiddleware,
  toast: Toast,
): ResultRender<ResetPasswordRequestResultData> => {
  const onResetPassword = async (email: string) => {
    const res = await middleware.onRequestPasswordChange(email);
    if (res.ok) {
      toast.success(successMessages.PASSWORD_RESET_REQUESTED);
      middleware.redirect(routes.login);
    } else {
      toast.error(getErrorMessage(res.error));
    }
  };

  return {
    type: 'render',
    data: {
      onResetPassword,
    },
  };
};

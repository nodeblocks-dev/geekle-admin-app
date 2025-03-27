import {AppMiddleware} from '../../../types';
import {Routes} from '../../../types/common';
import {ResultRender} from '../../../types/pages';
import {ResetPasswordSuccessResultData} from '../../../types/pages/resetPasswordSuccess';

export const useResetPasswordSuccessPage = (
  middleware: AppMiddleware,
  routes: Routes,
): ResultRender<ResetPasswordSuccessResultData> => {
  const onRedirect = () => {
    middleware.redirect(routes.login);
  };

  return {
    type: 'render',
    data: {
      onRedirect,
    },
  };
};

import {AppMiddleware} from '../../types';
import {Routes} from '../../types/common';
import {ResultRender} from '../types';
import {ResetPasswordSuccessResultData} from './types';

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

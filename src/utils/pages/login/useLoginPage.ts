import {AppMiddleware, AppState} from '../../../types';
import {Routes} from '../../../types/common';
import {PageResult} from '../../../types/pages';
import {LoginResultData} from '../../../types/pages/login';
import {getErrorMessage} from '../../common';

export const useLoginPage = (
  state: AppState,
  middleware: AppMiddleware,
  routes: Routes,
): PageResult<LoginResultData> => {
  if (middleware.isLoggedIn()) {
    return {
      type: 'redirect',
      url: state.intendedUrl || routes.applications,
    };
  }
  const onLogin = async (email: string, password: string) => {
    await middleware.onActionLogin({email, password});
    middleware.onSuccessLogin(state.intendedUrl || routes.applications);
  };
  return {
    type: 'render',
    data: {
      onLogin,
      error: getErrorMessage(state.errors),
      isLoading: state.isLoading,
      intendedUrl: state.intendedUrl,
    },
  };
};

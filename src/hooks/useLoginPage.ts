import {AppMiddleware, AppState} from '../types';
import {Routes} from '../types/common';
import {PageResult} from '../types/pages';
import {LoginResultData} from '../types/pages/login';
import {getErrorMessage} from '../utils/common';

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
    const result = await middleware.onActionLogin({email, password});
    if (result?.ok) {
      middleware.onSuccessLogin(state.intendedUrl || routes.applications);
      return;
    }
    //todo: fix types
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    //@ts-ignore
    if (result?.error?.response?.data?.innerError?.code === 'user_is_locked') {
      middleware.redirect(routes.blocked);
      return;
    }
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

import {routes} from '../../routes';
import {AppMiddleware, AppState} from '../../types/common';
import {getErrorMessage} from '../../utils/common';
import {PageResult} from '../types';
import {LoginResultData} from './types';

export const useLoginPage = (state: AppState, middleware: AppMiddleware): PageResult<LoginResultData> => {
  if (middleware.isLoggedIn()) {
    return {
      type: 'redirect',
      url: state.intendedUrl || routes.applications,
    };
  }
  const onLogin = async (email: string, password: string) => {
    const result = await middleware.onActionLogin({email, password});
    console.log('result', result);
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
      error: state.errors?.length
        ? getErrorMessage({
            code: state?.errors?.[0]?.code || '',
            name: state?.errors?.[0]?.code || '',
            message: state?.errors?.[0]?.message || '',
          })
        : '',
      isLoading: state.isLoading,
      intendedUrl: state.intendedUrl,
    },
  };
};

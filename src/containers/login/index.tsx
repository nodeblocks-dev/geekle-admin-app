import {SigninPage} from '../../components/Signin';
import {useLoginPage} from '../../hooks/useLoginPage';
import {AppMiddleware, AppState} from '../../types';
import {Routes} from '../../types/common';

export const LoginPage = (state: AppState, middleware: AppMiddleware, routes: Routes) => {
  const loginPage = useLoginPage(state, middleware, routes);

  if (loginPage.type === 'render') {
    const {error, isLoading, onLogin, intendedUrl} = loginPage.data;
    return <SigninPage error={error} isLoading={isLoading} onLogin={onLogin} intendedUrl={intendedUrl} />;
  }

  middleware.redirect(loginPage.url);
};

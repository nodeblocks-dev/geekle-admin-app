import {SigninPage} from '../../components/Signin';
import {AppMiddleware, AppState} from '../../types/common';
import {useLoginPage} from './hook';

export type LoginPageProps = {
  state: AppState;
  middleware: AppMiddleware;
};

export const LoginPage = ({state, middleware}: LoginPageProps) => {
  const loginPage = useLoginPage(state, middleware);

  if (loginPage.type === 'render') {
    const {error, isLoading, onLogin, intendedUrl} = loginPage.data;
    return <SigninPage error={error} isLoading={isLoading} onLogin={onLogin} intendedUrl={intendedUrl} />;
  }

  middleware.redirect(loginPage.url);
  return null;
};

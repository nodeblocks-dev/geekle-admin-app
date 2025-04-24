import {SignupPage} from '../../components/Signup';
import {AppMiddleware, AppState, Toast} from '../../types/common';
import {useAcceptInvitationPage} from './hook';

export type AcceptInvitationPageProps = {
  state: AppState;
  middleware: AppMiddleware;
  toast: Toast;
};

export const AcceptInvitationPage = ({state, middleware, toast}: AcceptInvitationPageProps) => {
  const acceptInvitationPage = useAcceptInvitationPage(state, middleware, toast);

  if (acceptInvitationPage.type === 'render') {
    const {email, onAcceptInvitation, hasError, error} = acceptInvitationPage.data;
    return <SignupPage email={email} onAcceptInvitation={onAcceptInvitation} hasError={hasError} error={error} />;
  }

  middleware.redirect(acceptInvitationPage.url);
  return null;
};

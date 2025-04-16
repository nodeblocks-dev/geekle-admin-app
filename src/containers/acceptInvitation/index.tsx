import {SignupPage} from '../../components/Signup';
import {AppMiddleware, AppState, Toast, UpdateState} from '../../types/common';
import {useAcceptInvitationPage} from './hook';

export type AcceptInvitationPageProps = {
  state: AppState;
  middleware: AppMiddleware;
  updateState: UpdateState;
  toast: Toast;
};

export const AcceptInvitationPage = ({state, middleware, updateState, toast}: AcceptInvitationPageProps) => {
  const acceptInvitationPage = useAcceptInvitationPage(state, middleware, updateState, toast);

  if (acceptInvitationPage.type === 'render') {
    const {email, onAcceptInvitation, hasError, error} = acceptInvitationPage.data;
    return <SignupPage email={email} onAcceptInvitation={onAcceptInvitation} hasError={hasError} error={error} />;
  }

  middleware.redirect(acceptInvitationPage.url);
  return null;
};

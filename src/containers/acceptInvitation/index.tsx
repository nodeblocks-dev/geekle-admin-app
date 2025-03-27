import {SignupPage} from '../../components/Signup';
import {useAcceptInvitationPage} from '../../hooks/useAcceptInvitationPage';
import {AppMiddleware, AppState} from '../../types';
import {Routes} from '../../types/common';

export const AcceptInvitationPage = (
  state: AppState,
  middleware: AppMiddleware,
  routes: Routes,
  updateState: (key: keyof AppState, value: AppState[typeof key]) => void,
  toast: {success: (message: string) => void; error: (message: string) => void},
) => {
  const acceptInvitationPage = useAcceptInvitationPage(state, middleware, routes, updateState, toast);

  if (acceptInvitationPage.type === 'render') {
    const {email, onAcceptInvitation, hasError, error} = acceptInvitationPage.data;
    return <SignupPage email={email} onAcceptInvitation={onAcceptInvitation} hasError={hasError} error={error} />;
  }

  middleware.redirect(acceptInvitationPage.url);
};

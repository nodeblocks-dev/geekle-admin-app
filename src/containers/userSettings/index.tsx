import {SettingsPage} from '../../components/Settings';
import {useUserSettingsPage} from '../../hooks/useUserSettingsPage';
import {AppMiddleware, AppState} from '../../types';
import {LoadingScreen} from '../../ui-kit/LoadingScreen';

export const UserSettingsPage = (
  state: AppState,
  middleware: AppMiddleware,
  toast: {success: (message: string) => void; error: (message: string) => void},
) => {
  const {
    data: {user, onNameChange, onEmailChange, onPhoneChange, onPasswordChange},
  } = useUserSettingsPage(state, middleware, toast);
  if (!user) {
    return <LoadingScreen />;
  }

  return (
    <SettingsPage
      user={user}
      onNameChange={onNameChange}
      onEmailChange={onEmailChange}
      onPhoneChange={onPhoneChange}
      onPasswordChange={onPasswordChange}
    />
  );
};

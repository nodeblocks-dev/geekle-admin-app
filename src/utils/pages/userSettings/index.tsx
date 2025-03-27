import {LoadingScreen} from '../../../components/LoadingScreen';
import {SettingsPage} from '../../../pages/Settings';
import {AppMiddleware, AppState} from '../../../types';
import {useUserSettingsPage} from './useUserSettingsPage';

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

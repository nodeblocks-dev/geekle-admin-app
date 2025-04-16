import {SettingsPage} from '../../components/Settings';
import {AppMiddleware, AppState} from '../../types/common';
import {LoadingScreen} from '../../ui-kit/LoadingScreen';
import {useUserSettingsPage} from './hook';

export type UserSettingsPageProps = {
  state: AppState;
  middleware: AppMiddleware;
  toast: {success: (message: string) => void; error: (message: string) => void};
};

export const UserSettingsPage = ({state, middleware, toast}: UserSettingsPageProps) => {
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

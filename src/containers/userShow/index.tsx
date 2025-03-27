import {UserPage} from '../../components/UserPage';
import {useUserShowPage} from '../../hooks/useUserShowPage';
import {AppMiddleware, AppState} from '../../types';
import {LoadingScreen} from '../../ui-kit/LoadingScreen';

export const UserShowPage = (
  state: AppState,
  middleware: AppMiddleware,
  updateState: (key: keyof AppState, value: AppState[typeof key]) => void,
  toast: {success: (message: string) => void; error: (message: string) => void},
) => {
  const {
    data: {user, attributes, categories, onLock, onUnlock},
  } = useUserShowPage(state, middleware, updateState, toast);
  if (!user) {
    return <LoadingScreen />;
  }

  return <UserPage user={user} attributes={attributes} categories={categories} onLock={onLock} onUnlock={onUnlock} />;
};

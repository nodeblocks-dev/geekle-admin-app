import {successMessages} from '../../../constants';
import {AppMiddleware, AppState} from '../../../types';
import {ResultRender} from '../../../types/pages';
import {UserShowResultData} from '../../../types/pages/userShow';
import {CustomUser} from '../../../types/user';
import {getErrorMessage} from '../../../utils/common';

export const useUserShowPage = (
  state: AppState,
  middleware: AppMiddleware,
  updateState: (key: keyof AppState, value: AppState[typeof key]) => void,
  toast: {success: (message: string) => void; error: (message: string) => void},
): ResultRender<UserShowResultData> => {
  const user = state.user;
  if (!user) {
    return {
      type: 'render',
      data: {user: {} as CustomUser, attributes: [], categories: [], onLock: async () => {}, onUnlock: async () => {}},
    };
  }

  const onLock = async () => {
    const res = await middleware.onLockUser(user.id, true);
    if (res) {
      updateState('user', {
        ...user,
        isLocked: true,
      });
      toast.success(successMessages.USER_LOCKED(user.name));
    } else {
      toast.error(getErrorMessage(state.errors));
    }
  };

  const onUnlock = async () => {
    const res = await middleware.onUnlockUser(user.id, true);
    if (res) {
      updateState('user', {
        ...user,
        isLocked: false,
      });
      toast.success(successMessages.USER_UNLOCKED(user.name));
    } else {
      toast.error(getErrorMessage(state.errors));
    }
  };

  return {
    type: 'render',
    data: {
      user,
      attributes: state.attributes || [],
      categories: state.categories || [],
      onLock,
      onUnlock,
    },
  };
};

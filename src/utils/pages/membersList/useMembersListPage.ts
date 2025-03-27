import {successMessages} from '../../../constants';
import {AppMiddleware, AppState} from '../../../types';
import {Routes} from '../../../types/common';
import {ResultRender} from '../../../types/pages';
import {MembersListResultData} from '../../../types/pages/membersList';
import {getTotalPages} from '../../../utils/common';
import {getErrorMessage} from '../../../utils/common';

export const useMembersListPage = (
  state: AppState,
  middleware: AppMiddleware,
  routes: Routes,
  updateState: (key: keyof AppState, value: AppState[typeof key]) => void,
  toast: {success: (message: string) => void; error: (message: string) => void},
): ResultRender<MembersListResultData> => {
  const searchParams = new URLSearchParams(window.location.search);
  const page = searchParams.get('page') ? Number(searchParams.get('page')) : 1;

  const onInvite = async (email: string) => {
    const res = await middleware.onCreateInvitation(email);
    if (res) {
      toast.success(successMessages.INVITATION_SENT);
      return;
    }
    toast.error(getErrorMessage(state.errors));
  };

  const onLock = async (id: string, name: string) => {
    const res = await middleware.onLockUser(id);
    if (res) {
      updateState(
        'users',
        state.users?.map(user => {
          if (user.id === id) {
            return {
              ...user,
              isLocked: true,
            };
          }
          return user;
        }),
      );
      toast.success(successMessages.USER_LOCKED(name));
    } else {
      toast.error(getErrorMessage(state.errors));
    }
  };

  const onUnlock = async (id: string, name: string) => {
    const res = await middleware.onUnlockUser(id);
    if (res) {
      updateState(
        'users',
        state.users?.map(user => {
          if (user.id === id) {
            return {
              ...user,
              isLocked: false,
            };
          }
          return user;
        }),
      );
      toast.success(successMessages.USER_UNLOCKED(name));
    } else {
      toast.error(getErrorMessage(state.errors));
    }
  };

  return {
    type: 'render',
    data: {
      onInvite,
      onLock,
      onUnlock,
      userId: state.loggedInUser?.id || '',
      members: state.users || [],
      isMenuOpen: state.isMenuOpen,
      onMenuOpen: () => middleware.onActionToggleMenu(!state.isMenuOpen),
      pagination: {
        currentPage: page,
        totalPages: getTotalPages(state.pagination?.users?.total || 0, state.pageSize?.usersList || 0),
        onPageChange: (page: number) => middleware.redirect(`${routes.members}?page=${page}`),
      },
    },
  };
};

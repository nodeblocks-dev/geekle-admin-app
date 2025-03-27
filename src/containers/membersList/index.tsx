import {MembersList} from '../../components/MembersList';
import {useMembersListPage} from '../../hooks/useMembersListPage';
import {AppMiddleware, AppState} from '../../types';
import {Routes} from '../../types/common';

export const MembersListPage = (
  state: AppState,
  middleware: AppMiddleware,
  routes: Routes,
  updateState: (key: keyof AppState, value: AppState[typeof key]) => void,
  toast: {success: (message: string) => void; error: (message: string) => void},
) => {
  const {
    data: {members, isMenuOpen, onMenuOpen, onInvite, onLock, onUnlock, pagination, userId},
  } = useMembersListPage(state, middleware, routes, updateState, toast);

  return (
    <MembersList
      isMenuOpen={isMenuOpen}
      onMenuOpen={onMenuOpen}
      members={members}
      onInvite={onInvite}
      onLock={onLock}
      onUnlock={onUnlock}
      pagination={pagination}
      userId={userId}
    />
  );
};

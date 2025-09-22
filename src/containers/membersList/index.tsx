import { MembersList } from "../../components/MembersList";
import { AppMiddleware, AppState, Toast, UpdateState } from "../../types/common";
import { useMembersListPage } from "./hook";

export type MembersListPageProps = {
  state: AppState;
  middleware: AppMiddleware;
  updateState: UpdateState;
  toast: Toast;
};

export const MembersListPage = ({
  state,
  middleware,
  updateState,
  toast,
}: MembersListPageProps) => {
  const {
    data: { members, isMenuOpen, onMenuOpen, onInvite, onLock, onUnlock, pagination, userId },
  } = useMembersListPage(state, middleware, updateState, toast);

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

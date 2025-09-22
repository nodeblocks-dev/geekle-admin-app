import { successMessages } from "../../constants";
import { routes } from "../../routes";
import { AppMiddleware, AppState, Toast, UpdateState } from "../../types/common";
import { getErrorMessage } from "../../utils/common";
import { getTotalPages } from "../../utils/common";
import { ResultRender } from "../types";
import { MembersListResultData } from "./types";

export const useMembersListPage = (
  state: AppState,
  middleware: AppMiddleware,
  updateState: UpdateState,
  toast: Toast
): ResultRender<MembersListResultData> => {
  const searchParams = new URLSearchParams(window.location.search);
  const page = searchParams.get("page") ? Number(searchParams.get("page")) : 1;

  const onInvite = async (email: string) => {
    const res = await middleware.onCreateInvitation(email);
    if (res.ok) {
      toast.success(successMessages.INVITATION_SENT);
      return;
    }
    // @ts-expect-error todo: fix backend types
    const { code, message } = res.error.response.data;
    toast.error(getErrorMessage({ code, message, name: "InvitationError" }));
  };

  const onLock = async (id: string, name: string) => {
    const res = await middleware.onLockUser(id);
    if (res.ok) {
      updateState(
        "users",
        state.users?.map((user) => {
          if (user.id === id) {
            return {
              ...user,
              isLocked: true,
            };
          }
          return user;
        })
      );
      toast.success(successMessages.USER_LOCKED(name));
    } else {
      toast.error(getErrorMessage(res.error));
    }
  };

  const onUnlock = async (id: string, name: string) => {
    const res = await middleware.onUnlockUser(id);
    if (res.ok) {
      updateState(
        "users",
        state.users?.map((user) => {
          if (user.id === id) {
            return {
              ...user,
              isLocked: false,
            };
          }
          return user;
        })
      );
      toast.success(successMessages.USER_UNLOCKED(name));
    } else {
      toast.error(getErrorMessage(res.error));
    }
  };

  return {
    type: "render",
    data: {
      onInvite,
      onLock,
      onUnlock,
      userId: state.loggedInUser?.id || "",
      members: state.users || [],
      isMenuOpen: state.isMenuOpen,
      onMenuOpen: () => middleware.onActionToggleMenu(!state.isMenuOpen),
      pagination: {
        currentPage: page,
        totalPages: getTotalPages(
          state.pagination?.users?.total || 0,
          state.pageSize?.usersList || 0
        ),
        onPageChange: (page: number) => middleware.redirect(`${routes.members}?page=${page}`),
      },
    },
  };
};

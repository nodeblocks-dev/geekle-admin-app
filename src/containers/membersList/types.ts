import { Pagination } from "../../types/common";
import { CustomUser } from "../../types/user";

export type MembersListResultData = {
  members: CustomUser[];
  isMenuOpen: boolean;
  onMenuOpen: () => void;
  onInvite: (email: string) => Promise<void>;
  onLock: (id: string, name: string) => Promise<void>;
  onUnlock: (id: string, name: string) => Promise<void>;
  pagination: Pagination;
  userId: string;
};

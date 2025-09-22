import { Pagination } from "../../types/common";
import { CustomUser } from "../../types/user";

export type UsersListResultData = {
  members: CustomUser[];
  isMenuOpen: boolean;
  onMenuOpen: () => void;
  onRedirect: (path: string) => void;
  pagination: Pagination;
};

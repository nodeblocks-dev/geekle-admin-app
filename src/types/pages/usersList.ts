import {CustomUser} from '../../types/user';
import {Pagination} from '../common';

export type UsersListResultData = {
  members: CustomUser[];
  isMenuOpen: boolean;
  onMenuOpen: () => void;
  onRedirect: (path: string) => void;
  pagination: Pagination;
};

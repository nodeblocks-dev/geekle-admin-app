import {AppMiddleware, AppState} from '../../../types';
import {Routes} from '../../../types/common';
import {ResultRender} from '../../../types/pages';
import {UsersListResultData} from '../../../types/pages/usersList';
import {getTotalPages} from '../../../utils/common';

export const useUsersListPage = (
  state: AppState,
  middleware: AppMiddleware,
  routes: Routes,
): ResultRender<UsersListResultData> => {
  const searchParams = new URLSearchParams(window.location.search);
  const page = searchParams.get('page') ? Number(searchParams.get('page')) : 1;

  return {
    type: 'render',
    data: {
      members: state.users || [],
      isMenuOpen: state.isMenuOpen,
      onMenuOpen: () => middleware.onActionToggleMenu(!state.isMenuOpen),
      onRedirect: middleware.redirect,
      pagination: {
        currentPage: page,
        totalPages: getTotalPages(state.pagination?.users?.total || 0, state.pageSize?.usersList || 0),
        onPageChange: (page: number) => middleware.redirect(`${routes.users}?page=${page}`),
      },
    },
  };
};

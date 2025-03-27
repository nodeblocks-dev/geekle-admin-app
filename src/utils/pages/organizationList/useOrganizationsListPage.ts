import {AppMiddleware, AppState} from '../../../types';
import {Routes} from '../../../types/common';
import {ResultRender} from '../../../types/pages';
import {OrganizationListResultData} from '../../../types/pages/organizationList';
import {getTotalPages} from '../../common';

export const useOrganizationsListPage = (
  state: AppState,
  middleware: AppMiddleware,
  routes: Routes,
): ResultRender<OrganizationListResultData> => {
  const searchParams = new URLSearchParams(window.location.search);
  const page = searchParams.get('page') ? Number(searchParams.get('page')) : 1;

  const onActionClick = (id: string) => {
    middleware.redirect(`${routes.applications}/${id}`);
  };

  const onRowClick = (id: string) => {
    middleware.redirect(`${routes.organizations}/${id}`);
  };

  return {
    type: 'render',
    data: {
      onRowClick,
      onActionClick,
      isLoading: state.isLoading,
      organizations: state.organizations || [],
      isMenuOpen: state.isMenuOpen,
      onMenuOpen: () => middleware.onActionToggleMenu(!state.isMenuOpen),
      pagination: {
        currentPage: page,
        totalPages: getTotalPages(
          state.pagination?.organizations?.total || 0,
          state.pageSize?.organizationApplicationList || 0,
        ),
        onPageChange: (page: number) => middleware.redirect(`${routes.organizations}?page=${page}`),
      },
    },
  };
};

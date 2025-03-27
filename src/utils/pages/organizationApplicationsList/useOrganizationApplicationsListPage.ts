import {AppMiddleware, AppState} from '../../../types';
import {Routes} from '../../../types/common';
import {AuditStatus} from '../../../types/organization';
import {ResultRender} from '../../../types/pages';
import {OrganizationApplicationsListResultData} from '../../../types/pages/organizationApplicationsList';
import {getTotalPages} from '../../../utils/common';

export const useOrganizationApplicationsListPage = (
  state: AppState,
  middleware: AppMiddleware,
  routes: Routes,
): ResultRender<OrganizationApplicationsListResultData> => {
  const searchParams = new URLSearchParams(window.location.search);
  const page = searchParams.get('page') ? Number(searchParams.get('page')) : 1;
  const tab = (searchParams.get('tab') as AuditStatus) || AuditStatus.WAITING_FOR_REVIEW;

  const onTabChange = (tab: string) => {
    middleware.redirect(`${routes.applications}?tab=${tab}`);
  };

  const onRowClick = (id: string) => {
    middleware.redirect(`${routes.applications}/${id}`);
  };

  return {
    type: 'render',
    data: {
      tab,
      onTabChange,
      onRowClick,
      isLoading: state.isLoading,
      organizations: state.organizations || [],
      isMenuOpen: state.isMenuOpen,
      onMenuOpen: middleware.onActionToggleMenu,
      pagination: {
        currentPage: page,
        totalPages: getTotalPages(
          state.pagination?.organizations?.total || 0,
          state.pageSize?.organizationApplicationList || 0,
        ),
        onPageChange: (page: number) => middleware.redirect(`${routes.applications}?page=${page}&tab=${tab}`),
      },
    },
  };
};

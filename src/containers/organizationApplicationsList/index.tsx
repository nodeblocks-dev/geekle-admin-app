import {ApplicationsList} from '../../components/ApplicationsList';
import {useOrganizationApplicationsListPage} from '../../hooks/useOrganizationApplicationsListPage';
import {AppMiddleware, AppState} from '../../types';
import {Routes} from '../../types/common';

export const OrganizationApplicationsListPage = (state: AppState, middleware: AppMiddleware, routes: Routes) => {
  const {
    data: {isLoading, organizations, isMenuOpen, onMenuOpen, tab, onTabChange, onRowClick, pagination},
  } = useOrganizationApplicationsListPage(state, middleware, routes);
  return (
    <ApplicationsList
      isLoading={isLoading}
      organizations={organizations}
      isMenuOpen={isMenuOpen}
      onMenuOpen={onMenuOpen}
      tab={tab}
      onTabChange={onTabChange}
      onRowClick={onRowClick}
      pagination={pagination}
    />
  );
};

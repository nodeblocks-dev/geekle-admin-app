import {OrganizationsList} from '../../components/OrganizationsList';
import {useOrganizationsListPage} from '../../hooks/useOrganizationsListPage';
import {AppMiddleware, AppState} from '../../types';
import {Routes} from '../../types/common';

export const OrganizationsListPage = (state: AppState, middleware: AppMiddleware, routes: Routes) => {
  const {
    data: {organizations, isMenuOpen, onMenuOpen, onRowClick, onActionClick, pagination, isLoading},
  } = useOrganizationsListPage(state, middleware, routes);
  return (
    <OrganizationsList
      isLoading={isLoading}
      organizations={organizations}
      isMenuOpen={isMenuOpen}
      onMenuOpen={onMenuOpen}
      onRowClick={onRowClick}
      onActionClick={onActionClick}
      pagination={pagination}
    />
  );
};

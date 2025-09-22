import { OrganizationsList } from "../../components/OrganizationsList";
import { AppMiddleware, AppState } from "../../types/common";
import { useOrganizationsListPage } from "./hook";

export type OrganizationsListPageProps = {
  state: AppState;
  middleware: AppMiddleware;
};

export const OrganizationsListPage = ({ state, middleware }: OrganizationsListPageProps) => {
  const {
    data: {
      organizations,
      isMenuOpen,
      onMenuOpen,
      onRowClick,
      onActionClick,
      pagination,
      isLoading,
    },
  } = useOrganizationsListPage(state, middleware);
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

import { ApplicationsList } from "../../components/ApplicationsList";
import { AppMiddleware, AppState } from "../../types/common";
import { useOrganizationApplicationsListPage } from "./hook";

export type OrganizationApplicationsListPageProps = {
  state: AppState;
  middleware: AppMiddleware;
};

export const OrganizationApplicationsListPage = ({
  state,
  middleware,
}: OrganizationApplicationsListPageProps) => {
  const {
    data: {
      isLoading,
      organizations,
      isMenuOpen,
      onMenuOpen,
      tab,
      onTabChange,
      onRowClick,
      pagination,
    },
  } = useOrganizationApplicationsListPage(state, middleware);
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

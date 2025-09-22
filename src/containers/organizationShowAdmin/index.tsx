import { OrganizationPage } from "../../components/OrganizationPage";
import { AppState } from "../../types/common";
import { LoadingScreen } from "../../ui-kit/LoadingScreen";
import { useOrganizationShowAdminPage } from "./hook";

export type OrganizationShowAdminPageProps = {
  state: AppState;
};

export const OrganizationShowAdminPage = ({ state }: OrganizationShowAdminPageProps) => {
  const {
    data: { organization },
  } = useOrganizationShowAdminPage(state);

  if (!organization) {
    return <LoadingScreen />;
  }
  return <OrganizationPage organization={organization} />;
};

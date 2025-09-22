import { ApplicationPage } from "../../components/ApplicationPage";
import { AppMiddleware, AppState } from "../../types/common";
import { LoadingScreen } from "../../ui-kit/LoadingScreen";
import { useOrganizationApplicationShowAdminPage } from "./hook";

export type OrganizationApplicationShowAdminPageProps = {
  state: AppState;
  middleware: AppMiddleware;
  toast: { success: (message: string) => void };
};

export const OrganizationApplicationShowAdminPage = ({
  state,
  middleware,
  toast,
}: OrganizationApplicationShowAdminPageProps) => {
  const {
    data: { organization, onApprove, onReject },
  } = useOrganizationApplicationShowAdminPage(state, middleware, toast);
  if (!organization) {
    return <LoadingScreen />;
  }
  return <ApplicationPage organization={organization} onApprove={onApprove} onReject={onReject} />;
};

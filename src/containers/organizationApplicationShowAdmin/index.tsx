import {ApplicationPage} from '../../components/ApplicationPage';
import {useOrganizationApplicationShowAdminPage} from '../../hooks/useOrganizationApplicationShowAdminPage';
import {AppMiddleware, AppState} from '../../types';
import {LoadingScreen} from '../../ui-kit/LoadingScreen';

export const OrganizationApplicationShowAdminPage = (
  state: AppState,
  middleware: AppMiddleware,
  toast: {success: (message: string) => void},
) => {
  const {
    data: {organization, onApprove, onReject},
  } = useOrganizationApplicationShowAdminPage(state, middleware, toast);
  if (!organization) {
    return <LoadingScreen />;
  }
  return <ApplicationPage organization={organization} onApprove={onApprove} onReject={onReject} />;
};

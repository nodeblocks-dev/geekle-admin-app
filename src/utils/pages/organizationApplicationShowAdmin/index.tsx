import {LoadingScreen} from '../../../components/LoadingScreen';
import {ApplicationPage} from '../../../pages/ApplicationPage';
import {AppMiddleware, AppState} from '../../../types';
import {useOrganizationApplicationShowAdminPage} from './useOrganizationApplicationShowAdminPage';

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

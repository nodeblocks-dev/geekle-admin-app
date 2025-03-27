import {useOrganizationShowAdminPage} from '../../hooks/useOrganizationShowAdminPage';
import {OrganizationPage} from '../../pages/OrganizationPage';
import {AppState} from '../../types';
import {LoadingScreen} from '../../ui-kit/LoadingScreen';

export const OrganizationShowAdminPage = (state: AppState) => {
  const {
    data: {organization},
  } = useOrganizationShowAdminPage(state);

  if (!organization) {
    return <LoadingScreen />;
  }
  return <OrganizationPage organization={organization} />;
};

import {LoadingScreen} from '../../../components/LoadingScreen';
import {OrganizationPage} from '../../../pages/OrganizationPage';
import {AppState} from '../../../types';
import {useOrganizationShowAdminPage} from './useOrganizationShowAdminPage';

export const OrganizationShowAdminPage = (state: AppState) => {
  const {
    data: {organization},
  } = useOrganizationShowAdminPage(state);

  if (!organization) {
    return <LoadingScreen />;
  }
  return <OrganizationPage organization={organization} />;
};

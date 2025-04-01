import {OrganizationPage} from '../../components/OrganizationPage';
import {AppState} from '../../types';
import {LoadingScreen} from '../../ui-kit/LoadingScreen';
import {useOrganizationShowAdminPage} from './hook';

export const OrganizationShowAdminPage = (state: AppState) => {
  const {
    data: {organization},
  } = useOrganizationShowAdminPage(state);

  if (!organization) {
    return <LoadingScreen />;
  }
  return <OrganizationPage organization={organization} />;
};

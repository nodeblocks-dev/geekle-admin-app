import {AppState} from '../../../types';
import {ResultRender} from '../../../types/pages';
import {OrganizationShowAdminResultData} from '../../../types/pages/organizationShowAdmin';

export const useOrganizationShowAdminPage = (state: AppState): ResultRender<OrganizationShowAdminResultData> => {
  return {
    type: 'render',
    data: {
      organization: state.organization,
    },
  };
};

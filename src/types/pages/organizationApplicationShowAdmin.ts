import {CustomOrganization} from '../organization';

export type OrganizationApplicationShowAdminResultData = {
  onApprove: () => Promise<void>;
  onReject: () => Promise<void>;
  organization?: CustomOrganization;
};

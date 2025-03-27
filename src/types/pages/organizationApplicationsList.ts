import {Pagination} from '../common';
import {AuditStatus, CustomOrganization} from '../organization';

export type OrganizationApplicationsListResultData = {
  isLoading: boolean;
  organizations: CustomOrganization[];
  isMenuOpen: boolean;
  onMenuOpen: (isOpen: boolean) => void;
  tab: AuditStatus;
  onTabChange: (tab: string) => void;
  onRowClick: (id: string) => void;
  pagination: Pagination;
};

import {Pagination} from '../common';
import {CustomOrganization} from '../organization';

export type OrganizationListResultData = {
  isLoading: boolean;
  organizations: CustomOrganization[];
  isMenuOpen: boolean;
  onMenuOpen: (isOpen: boolean) => void;
  onRowClick: (id: string) => void;
  onActionClick: (id: string) => void;
  pagination: Pagination;
};

import { Pagination } from "../../types/common";
import { CustomOrganization } from "../../types/organization";

export type OrganizationListResultData = {
  isLoading: boolean;
  organizations: CustomOrganization[];
  isMenuOpen: boolean;
  onMenuOpen: (isOpen: boolean) => void;
  onRowClick: (id: string) => void;
  onActionClick: (id: string) => void;
  pagination: Pagination;
};

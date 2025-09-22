import { Pagination } from "../../types/common";
import { AuditStatus, CustomOrganization } from "../../types/organization";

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

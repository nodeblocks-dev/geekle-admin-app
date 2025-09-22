import "./styles.css";

import { type api } from "@basaldev/blocks-frontend-sdk";
import { ListOrganizations } from "@nodeblocks/frontend-list-organization-block";

import { statuses } from "../../constants";
import { routes } from "../../routes";
import { AuditStatus, CustomOrganization } from "../../types/organization";
import { AsideBar } from "../../ui-kit/AsideBar";
import { formatDate } from "../../utils/dateFormatter";
import { HeaderSection } from "./blocks";

const columns = [
  {
    header: "企業名",
    accessorKey: "name",
    meta: {
      shouldStretch: true,
    },
  },
  {
    header: "担当者氏名",
    accessorFn: (row: CustomOrganization) => {
      return row.customFields?.application_user_info?.contact_name;
    },
    meta: {
      shouldStretch: true,
    },
  },
  {
    header: "メールアドレス",
    accessorFn: (row: CustomOrganization) => {
      return row.customFields?.application_user_info?.contact_email_address;
    },
    meta: {
      shouldStretch: true,
    },
  },
  {
    header: "申請日",
    accessorFn: (row: api.OrganizationResponse) => {
      return formatDate(row.createdAt);
    },
    meta: {
      shouldStretch: true,
    },
  },
  {
    header: "ステータス",
    accessorFn: (row: api.OrganizationResponse) => {
      return statuses[row.auditStatus as keyof typeof statuses];
    },
    meta: {
      shouldStretch: true,
    },
  },
];

const tabs: { key: AuditStatus | "all"; label: string }[] = [
  {
    key: AuditStatus.WAITING_FOR_REVIEW,
    label: "審査中",
  },
  {
    key: AuditStatus.APPROVED,
    label: "承認済",
  },
  {
    key: AuditStatus.REJECTED,
    label: "却下",
  },
  {
    key: "all",
    label: "すべて",
  },
];

export interface ApplicationsListProps {
  isLoading: boolean;
  organizations: api.OrganizationResponse[];
  isMenuOpen: boolean;
  onMenuOpen: (isOpen: boolean) => void;
  pagination: {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
  };
  tab: AuditStatus;
  onTabChange: (tab: AuditStatus) => void;
  onRowClick: (id: string) => void;
}

const emptyMessageStage = {
  [AuditStatus.WAITING_FOR_REVIEW]: {
    icon: "approval",
    message: "審査が必要な利用申請はありません",
  },
  [AuditStatus.APPROVED]: {
    icon: "approval",
    message: "承認済みの利用申請はありません",
  },
  [AuditStatus.REJECTED]: {
    icon: "approval",
    message: "却下された利用申請はありません",
  },
  all: {
    icon: "approval",
    message: "利用申請はまだありません",
  },
};

export function ApplicationsList({
  organizations,
  isMenuOpen,
  onMenuOpen,
  pagination,
  tab,
  onTabChange,
  onRowClick,
}: ApplicationsListProps) {
  return (
    <div className="applications-list-wrapper">
      <AsideBar isMenuOpen={isMenuOpen} onMenuOpen={onMenuOpen} currentPath={routes.applications} />
      <div className="applications-list-container">
        <ListOrganizations
          fieldOptions={{
            TabSection: {
              currentTab: tab,
              onTabChange: onTabChange,
              tabs: tabs,
            },
            ContentSection: {
              rowHref: (row) => row.id,
              onNavigate: onRowClick,
              pagination: {
                currentPage: pagination.currentPage,
                totalPages: pagination.totalPages,
                onPageChange: pagination.onPageChange,
              },
              emptyState: {
                icon: emptyMessageStage[tab as keyof typeof emptyMessageStage].icon,
                message: emptyMessageStage[tab as keyof typeof emptyMessageStage].message,
              },
            },
          }}
          columns={columns}
          data={organizations}
        >
          {({ defaultBlocks, fieldOptions }) => {
            const blocks = {
              ...defaultBlocks,
              HeaderSection: HeaderSection,
            };
            return {
              blocks: {
                ...blocks,
                Search: undefined,
              },
              fieldOptions: fieldOptions,
            };
          }}
        </ListOrganizations>
      </div>
    </div>
  );
}

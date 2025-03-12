import './styles.css';

import {Button} from '@basaldev/blocks-frontend-framework';
import {ListOrganizations} from '@nodeblocks/frontend-list-organization-block';

import {AsideBar} from '../../components/AsideBar';
import {statuses} from '../../constants';
import {AuditStatus, CustomOrganization} from '../../types/organization';
import {HeaderSection} from './blocks';

const initColumns = [
  {
    header: '企業名',
    accessorKey: 'name',
    meta: {
      shouldStretch: true,
    },
  },
  {
    header: '申請日',
    accessorFn: (row: CustomOrganization) => {
      return new Date(row.createdAt || '').toLocaleDateString();
    },
    meta: {
      shouldStretch: true,
    },
  },
  {
    header: '利用開始日',
    accessorFn: (row: CustomOrganization) => {
      return row.customFields?.application_approval_date
        ? new Date(
            row.customFields?.application_approval_date,
          ).toLocaleDateString()
        : '-';
    },
    meta: {
      shouldStretch: true,
    },
  },
  {
    header: 'ステータス',
    accessorFn: (row: CustomOrganization) => {
      return statuses[row.auditStatus as keyof typeof statuses];
    },
    meta: {
      shouldStretch: true,
    },
  },
];

export interface OrganizationsListProps {
  isLoading: boolean;
  organizations: CustomOrganization[];
  isMenuOpen: boolean;
  onMenuOpen: (isOpen: boolean) => void;
  pagination: {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
  };
  onRowClick: (id: string) => void;
  onActionClick: (orgId: string) => void;
}

export function OrganizationsList({
  organizations,
  isMenuOpen,
  onMenuOpen,
  pagination,
  onRowClick,
  onActionClick,
}: OrganizationsListProps) {
  const columns = [
    ...initColumns,
    {
      header: '',
      id: 'actions',
      meta: {
        shouldStretch: true,
      },
      cell: ({row}: {row: {original: CustomOrganization}}) => {
        const id = row.original.id;
        const name = row.original.name;
        if (!id || !name)
          return <td className="organization-list-custom-button" />;
        if (row.original.auditStatus !== AuditStatus.WAITING_FOR_REVIEW)
          return <td className="organization-list-custom-button" />;

        return (
          <td
            className="organization-list-custom-button"
            onClick={e => e.stopPropagation()}
          >
            <Button onClick={() => onActionClick(id)}>
              <span className="material-symbols-outlined">gavel</span>
              利用申請を確認
            </Button>
          </td>
        );
      },
    },
  ];

  return (
    <div className="organizations-list-wrapper">
      <AsideBar isMenuOpen={isMenuOpen} onMenuOpen={onMenuOpen} />
      <div className="organizations-list-container">
        <ListOrganizations<CustomOrganization>
          showTabs={false}
          fieldOptions={{
            ContentSection: {
              rowHref: row => row.id,
              onNavigate: onRowClick,
              pagination: {
                currentPage: pagination.currentPage,
                totalPages: pagination.totalPages,
                onPageChange: pagination.onPageChange,
              },
            },
          }}
          columns={columns}
          data={organizations}
        >
          {({defaultBlocks, fieldOptions}) => {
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

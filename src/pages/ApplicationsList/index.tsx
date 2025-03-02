import {api} from '@basaldev/blocks-frontend-sdk';
import {SideNavigation} from '@nodeblocks/frontend-side-navigation-block';
import {ListOrganizations} from '@nodeblocks/frontend-list-organization-block';
import './styles.css';
import {HeaderSection} from './blocks';
import {routes} from '../../routes';

const columns = [
  {
    header: '企業名',
    accessorKey: 'name',
    meta: {
      shouldStretch: true,
    },
  },
  {
    header: '申請日',
    accessorKey: 'createdAt',
    accessorFn: (row: {createdAt: string | number | Date}) => {
      return new Date(row.createdAt).toLocaleDateString();
    },
    meta: {
      shouldStretch: true,
    },
  },
  {
    header: 'ステータス',
    accessorKey: 'status',
    meta: {
      shouldStretch: true,
    },
  },
];

const tabs = [
  {
    key: 'waiting_for_review',
    label: '審査中',
  },
  {
    key: 'approved',
    label: '承認済',
  },
  {
    key: 'rejected',
    label: '却下',
  },
  {
    key: 'all',
    label: 'すべて',
  },
];

export interface ApplicationsListProps {
  isLoading: boolean;
  organizations?: api.OrganizationResponse[];
  isMenuOpen: boolean;
  onMenuOpen: (isOpen: boolean) => void;
  onRedirect: (path: string) => void;
}

export function ApplicationsList({
  organizations,
  isMenuOpen,
  onMenuOpen,
  onRedirect,
}: ApplicationsListProps) {
  const searchParams = new URLSearchParams(window.location.search);
  const tab = searchParams.get('tab') || 'waiting_for_review';

  const onTabChange = (tab: string) => {
    onRedirect(`${routes.applications}?tab=${tab}`);
  };

  const onRowClick = (row: api.OrganizationResponse) => {
    onRedirect(`${routes.applications}/${row.id}`);
  };

  return (
    <div className="home-page-wrapper">
      <SideNavigation
        isFloating={false}
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={onMenuOpen}
        backgroundColor="tertiary"
      >
        <SideNavigation.Items>
          <a className="side-navigation-item" href={routes.applications}>
            <span className="material-symbols-outlined">approval</span>
            <span className="nbb-hidden-when-closed"> 利用申請</span>
          </a>
          <a className="side-navigation-item" href="#">
            <span className="material-symbols-outlined">maps_home_work</span>
            <span className="nbb-hidden-when-closed"> 企業</span>
          </a>
          <a className="side-navigation-item" href="#">
            <span className="material-symbols-outlined">computer</span>
            <span className="nbb-hidden-when-closed"> ユーザー</span>
          </a>
          <a className="side-navigation-item" href="#">
            <span className="material-symbols-outlined">payments</span>
            <span className="nbb-hidden-when-closed"> 請求</span>
          </a>
          <a className="side-navigation-item" href="#">
            <span className="material-symbols-outlined">person</span>
            <span className="nbb-hidden-when-closed"> メンバー</span>
          </a>
        </SideNavigation.Items>
      </SideNavigation>
      <main>
        <ListOrganizations
          fieldOptions={{
            TabSection: {
              currentTab: tab,
              onTabChange: onTabChange,
              tabs: tabs,
            },
            ContentSection: {
              onNavigate: onRowClick,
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
      </main>
    </div>
  );
}

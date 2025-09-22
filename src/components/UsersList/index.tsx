import "./styles.css";

import { type api } from "@basaldev/blocks-frontend-sdk";
import { ListUsers } from "@nodeblocks/frontend-list-users-block";

import { routes } from "../../routes";
import { AsideBar } from "../../ui-kit/AsideBar";
import { formatDate } from "../../utils/dateFormatter";
import { HeaderSection } from "./blocks";

export type UsersListProps = {
  isMenuOpen: boolean;
  onMenuOpen: (isOpen: boolean) => void;
  members: api.UserResponse[];
  onRedirect: (path: string) => void;
  pagination: {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
  };
};

const columns = [
  {
    accessor: (row: api.UserResponse) => {
      return row.name;
    },
    props: {
      header: "氏名",
      accessorKey: "name",
      meta: {
        shouldStretch: true,
      },
    },
  },
  {
    accessor: (row: api.UserResponse) => {
      return formatDate(row.createdAt);
    },
    props: {
      header: "登録日",
      accessorKey: "createdAt",
      meta: {
        shouldStretch: true,
      },
    },
  },
  {
    accessor: (row: api.UserResponse) => {
      return row.isLocked ? "利用停止中" : "利用中";
    },
    props: {
      header: "ステータス",
      accessorKey: "isLocked",
      meta: {
        shouldStretch: true,
      },
    },
  },
];

export const UsersList = ({
  isMenuOpen,
  onMenuOpen,
  members,
  onRedirect,
  pagination,
}: UsersListProps) => {
  const onRowClick = (id: string) => {
    onRedirect(`${routes.users}/${id}`);
  };

  return (
    <div className="users-list-wrapper">
      <AsideBar isMenuOpen={isMenuOpen} onMenuOpen={onMenuOpen} currentPath={routes.users} />
      <div className="users-list-container">
        <ListUsers
          pagination={{
            currentPage: pagination.currentPage,
            totalPages: pagination.totalPages,
            onPageChange: pagination.onPageChange,
          }}
          rowHref={(row) => row.id}
          data={members}
          columns={columns}
          onNavigate={onRowClick}
          emptyDataView={{
            icon: "computer",
            message: "ユーザーはまだありません",
          }}
        >
          {({ defaultBlocks }) => {
            const blocks = {
              ...defaultBlocks,
              Title: () => <HeaderSection />,
            };
            return {
              blocks: {
                ...blocks,
                Search: undefined,
              },
            };
          }}
        </ListUsers>
      </div>
    </div>
  );
};

import "./styles.css";

import { type api } from "@basaldev/blocks-frontend-sdk";
import { ListUsers } from "@nodeblocks/frontend-list-users-block";

import { routes } from "../../routes";
import { AsideBar } from "../../ui-kit/AsideBar";
import { HeaderSection, MemberActionMenu } from "./blocks";

export type MembersListProps = {
  userId: string;
  isMenuOpen: boolean;
  onMenuOpen: (isOpen: boolean) => void;
  members: api.UserResponse[];
  onInvite: (email: string) => void;
  onLock: (id: string, name: string) => void;
  onUnlock: (id: string, name: string) => void;
  pagination: {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
  };
};

const initColumns = [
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
      return row.email;
    },
    props: {
      header: "メールアドレス",
      accessorKey: "email",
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
      meta: {
        shouldStretch: true,
      },
    },
  },
];

export const MembersList = ({
  isMenuOpen,
  onMenuOpen,
  members,
  onInvite,
  pagination,
  onLock,
  onUnlock,
  userId,
}: MembersListProps) => {
  const columns = [
    ...initColumns,
    {
      accessor: () => "",
      props: {
        header: "",
        id: "actions",
        meta: {
          shouldStretch: true,
        },
        cell: ({ row }: { row: { original: api.UserResponse } }) => {
          return (
            <td className="members-list-custom-button">
              {userId !== row.original.id && (
                <MemberActionMenu row={row} onLock={onLock} onUnlock={onUnlock} />
              )}
            </td>
          );
        },
      },
    },
  ];

  return (
    <div className="members-list-wrapper">
      <AsideBar isMenuOpen={isMenuOpen} onMenuOpen={onMenuOpen} currentPath={routes.members} />
      <div className="members-list-container">
        <ListUsers
          pagination={{
            currentPage: pagination.currentPage,
            totalPages: pagination.totalPages,
            onPageChange: pagination.onPageChange,
          }}
          columns={columns}
          data={members}
          emptyDataView={{
            icon: "person",
            message: "メンバーはまだありません",
          }}
        >
          {({ defaultBlocks }) => {
            const blocks = {
              ...defaultBlocks,
              Title: () => <HeaderSection onInvite={onInvite} />,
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

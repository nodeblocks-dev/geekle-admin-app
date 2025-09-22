import { UsersList } from "../../components/UsersList";
import { AppMiddleware, AppState } from "../../types/common";
import { useUsersListPage } from "./hook";

export type UsersListPageProps = {
  state: AppState;
  middleware: AppMiddleware;
};

export const UsersListPage = ({ state, middleware }: UsersListPageProps) => {
  const {
    data: { members, isMenuOpen, onMenuOpen, onRedirect, pagination },
  } = useUsersListPage(state, middleware);
  return (
    <UsersList
      members={members}
      isMenuOpen={isMenuOpen}
      onMenuOpen={onMenuOpen}
      onRedirect={onRedirect}
      pagination={pagination}
    />
  );
};

import {UsersList} from '../../components/UsersList';
import {useUsersListPage} from '../../hooks/useUsersListPage';
import {AppMiddleware, AppState} from '../../types';
import {Routes} from '../../types/common';

export const UsersListPage = (state: AppState, middleware: AppMiddleware, routes: Routes) => {
  const {
    data: {members, isMenuOpen, onMenuOpen, onRedirect, pagination},
  } = useUsersListPage(state, middleware, routes);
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

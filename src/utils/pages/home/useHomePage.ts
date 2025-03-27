import {AppMiddleware} from '../../../types';
import {Routes} from '../../../types/common';
import {ResultRedirect} from '../../../types/pages';

export const useHomePage = (middleware: AppMiddleware, routes: Routes): ResultRedirect => {
  if (middleware.isLoggedIn()) {
    return {
      type: 'redirect',
      url: routes.applications,
    };
  }
  return {
    type: 'redirect',
    url: routes.login,
  };
};

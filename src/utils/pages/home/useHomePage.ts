import {AppMiddleware} from '../../../types';
import {Routes} from '../../../types/common';
import {ResultRedirect} from '../../../types/pages';

export const useHomePage = (middleware: AppMiddleware, routes: Routes): ResultRedirect => {
  const redirectUrl = middleware.isLoggedIn() ? routes.applications : routes.login;
  return {
    type: 'redirect',
    url: redirectUrl,
  };
};

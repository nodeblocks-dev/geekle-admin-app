import {AppMiddleware} from '../../../types';
import {Routes} from '../../../types/common';
import {useHomePage} from './useHomePage';

export const HomePage = (middleware: AppMiddleware, routes: Routes) => {
  const homePage = useHomePage(middleware, routes);
  middleware.redirect(homePage.url);
};

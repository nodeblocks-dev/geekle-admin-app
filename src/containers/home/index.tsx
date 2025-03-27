import {useHomePage} from '../../hooks/useHomePage';
import {AppMiddleware} from '../../types';
import {Routes} from '../../types/common';

export const HomePage = (middleware: AppMiddleware, routes: Routes) => {
  const homePage = useHomePage(middleware, routes);
  middleware.redirect(homePage.url);
};

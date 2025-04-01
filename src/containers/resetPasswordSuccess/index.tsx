import {ResetPasswordSuccessPage as ResetPasswordSuccessBasePage} from '../../components/ResetPasswordSuccess';
import {AppMiddleware} from '../../types';
import {Routes} from '../../types/common';
import {useResetPasswordSuccessPage} from './hook';

export const ResetPasswordSuccessPage = (middleware: AppMiddleware, routes: Routes) => {
  const {
    data: {onRedirect},
  } = useResetPasswordSuccessPage(middleware, routes);
  return <ResetPasswordSuccessBasePage onRedirect={onRedirect} />;
};

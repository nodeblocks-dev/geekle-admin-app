import {useResetPasswordSuccessPage} from '../../hooks/useResetPasswordSuccessPage';
import {ResetPasswordSuccessPage as ResetPasswordSuccessBasePage} from '../../pages/ResetPasswordSuccess';
import {AppMiddleware} from '../../types';
import {Routes} from '../../types/common';

export const ResetPasswordSuccessPage = (middleware: AppMiddleware, routes: Routes) => {
  const {
    data: {onRedirect},
  } = useResetPasswordSuccessPage(middleware, routes);
  return <ResetPasswordSuccessBasePage onRedirect={onRedirect} />;
};

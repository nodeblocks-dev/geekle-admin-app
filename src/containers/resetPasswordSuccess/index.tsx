import {ResetPasswordSuccessPage as ResetPasswordSuccessBasePage} from '../../components/ResetPasswordSuccess';
import {useResetPasswordSuccessPage} from '../../hooks/useResetPasswordSuccessPage';
import {AppMiddleware} from '../../types';
import {Routes} from '../../types/common';

export const ResetPasswordSuccessPage = (middleware: AppMiddleware, routes: Routes) => {
  const {
    data: {onRedirect},
  } = useResetPasswordSuccessPage(middleware, routes);
  return <ResetPasswordSuccessBasePage onRedirect={onRedirect} />;
};

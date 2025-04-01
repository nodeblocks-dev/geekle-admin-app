import {ResetPasswordSubmitPage as ResetPasswordSubmitBasePage} from '../../components/ResetPasswordSubmit';
import {AppMiddleware, AppState} from '../../types';
import {Routes} from '../../types/common';
import {useResetPasswordSubmitPage} from './hook';

export const ResetPasswordSubmitPage = (
  state: AppState,
  middleware: AppMiddleware,
  routes: Routes,
  toast: {error: (message: string) => void},
) => {
  const {
    data: {onSubmitResetPassword},
  } = useResetPasswordSubmitPage(state, middleware, routes, toast);
  return <ResetPasswordSubmitBasePage onSubmitResetPassword={onSubmitResetPassword} />;
};

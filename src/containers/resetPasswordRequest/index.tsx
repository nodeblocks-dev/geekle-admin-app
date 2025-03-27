import {useResetPasswordRequestPage} from '../../hooks/useResetPasswordRequestPage';
import {ResetPasswordPage} from '../../pages/ResetPassword';
import {AppMiddleware, AppState} from '../../types';
import {Routes} from '../../types/common';

export const ResetPasswordRequestPage = (
  state: AppState,
  middleware: AppMiddleware,
  routes: Routes,
  toast: {success: (message: string) => void; error: (message: string) => void},
) => {
  const {
    data: {onResetPassword},
  } = useResetPasswordRequestPage(state, middleware, routes, toast);
  return <ResetPasswordPage onResetPassword={onResetPassword} />;
};

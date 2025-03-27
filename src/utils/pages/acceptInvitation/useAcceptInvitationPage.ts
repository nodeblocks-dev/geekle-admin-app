import {errorMessages, successMessages} from '../../../constants';
import {AppMiddleware, AppState} from '../../../types';
import {Routes} from '../../../types/common';
import {PageResult} from '../../../types/pages';
import {AcceptInvitationResultData} from '../../../types/pages/acceptInvitation';
import {getErrorMessage} from '../../../utils/common';

export const useAcceptInvitationPage = (
  state: AppState,
  middleware: AppMiddleware,
  routes: Routes,
  updateState: (key: keyof AppState, value: AppState[typeof key]) => void,
  toast: {success: (message: string) => void; error: (message: string) => void},
): PageResult<AcceptInvitationResultData> => {
  const path = window.location.pathname?.split('/');
  const token = path[path.length - 1];
  const invitationId = path[path.length - 2];

  if (!token || !invitationId) {
    return {
      type: 'redirect',
      url: routes.notFound,
    };
  }

  const searchParams = new URLSearchParams(window.location.search);
  const email = searchParams.get('email') || '';

  const onAcceptInvitation = async (name: string, password: string, repeatPassword: string) => {
    if (!name || !password || !repeatPassword) {
      updateState('hasError', true);
      updateState('errors', [
        ...state.errors,
        {
          code: 'ALL_FIELDS_REQUIRED',
          error: new Error(errorMessages.ALL_FIELDS_REQUIRED),
          message: errorMessages.ALL_FIELDS_REQUIRED,
        },
      ]);
      return;
    }
    if (password !== repeatPassword) {
      updateState('hasError', true);
      updateState('errors', [
        ...state.errors,
        {
          code: 'PASSWORD_NOT_MATCH',
          error: new Error(errorMessages.PASSWORD_NOT_MATCH),
          message: errorMessages.PASSWORD_NOT_MATCH,
        },
      ]);
      return;
    }
    const res = await middleware.onAcceptInvitation({
      invitationId,
      name,
      password,
      token,
      typeId: '100',
    });
    if (res) {
      toast.success(successMessages.ACCOUNT_CREATED);
      middleware.redirect(routes.login);
    } else {
      toast.error(getErrorMessage(state.errors));
    }
  };

  return {
    type: 'render',
    data: {
      email,
      onAcceptInvitation,
      hasError: state.hasError,
      error: state.errors?.slice(-1)[0],
    },
  };
};

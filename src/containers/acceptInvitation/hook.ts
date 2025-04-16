import {errorMessages, successMessages} from '../../constants';
import {routes} from '../../routes';
import {AppMiddleware, AppState, Toast, UpdateState} from '../../types/common';
import {getErrorMessage} from '../../utils/common';
import {PageResult} from '../types';
import {AcceptInvitationResultData} from './types';

export const useAcceptInvitationPage = (
  state: AppState,
  middleware: AppMiddleware,
  updateState: UpdateState,
  toast: Toast,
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
  const email = (searchParams.get('email') || '').replace(' ', '+');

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

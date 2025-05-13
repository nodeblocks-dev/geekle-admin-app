import {errorMessages, successMessages} from '../../constants';
import {routes} from '../../routes';
import {AppMiddleware, AppState, Toast} from '../../types/common';
import {getErrorMessage} from '../../utils/common';
import {PasswordValidator} from '../../utils/validation/passwordValidator';
import {PageResult} from '../types';
import {AcceptInvitationResultData} from './types';

export const useAcceptInvitationPage = (
  state: AppState,
  middleware: AppMiddleware,
  toast: Toast,
): PageResult<AcceptInvitationResultData> => {
  const path = window.location.pathname?.split('/');
  const token = path[path.length - 1];
  const invitationId = path[path.length - 2];

  const searchParams = new URLSearchParams(window.location.search);
  const email = (searchParams.get('email') || '').replace(' ', '+');

  const onAcceptInvitation = async (name: string, password: string, repeatPassword: string) => {
    if (!name || !password || !repeatPassword) {
      toast.error(errorMessages.ALL_FIELDS_REQUIRED);
      return;
    }
    const passwordValidationResult = new PasswordValidator(repeatPassword).validate(password);
    if (!passwordValidationResult.isValid) {
      toast.error(passwordValidationResult.errors[0]);
      return;
    }

    const res = await middleware.onAcceptInvitation({
      invitationId,
      name,
      password,
      token,
      typeId: '100',
    });
    if (res.ok) {
      await middleware.onActionLogin({
        email: email,
        password: password,
      });
      middleware.onSuccessLogin(routes.applications);
      toast.success(successMessages.ACCOUNT_CREATED);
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

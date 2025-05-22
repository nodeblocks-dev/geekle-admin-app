import {useState} from 'react';

import {validationErrors} from '../../constants';
import {routes} from '../../routes';
import {AppMiddleware, AppState, Toast} from '../../types/common';
import {getErrorMessage} from '../../utils/common';
import {validateEmail, validateLoginPassword} from '../../utils/validation';
import {PageResult} from '../types';
import {LoginFormData, LoginResultData} from './types';

export const useLoginPage = (state: AppState, middleware: AppMiddleware, toast: Toast): PageResult<LoginResultData> => {
  const [data, setData] = useState<LoginFormData>({
    email: '',
    password: '',
  });

  const [errors, setErrors] = useState<LoginFormData>({
    email: '',
    password: '',
  });

  const isSubmitDisabled =
    Object.values(data).some(value => value === '') || Object.values(errors).some(value => value !== '');

  if (middleware.isLoggedIn()) {
    return {
      type: 'redirect',
      url: state.intendedUrl || routes.applications,
    };
  }
  const onLogin = async (email: string, password: string) => {
    const result = await middleware.onActionLogin({email, password});
    if (result?.ok) {
      middleware.onSuccessLogin(state.intendedUrl || routes.applications);
      return;
    }
    //todo: fix types
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    //@ts-ignore
    if (result?.error?.response?.data?.innerError?.code === 'user_is_locked') {
      middleware.redirect(routes.blocked);
      return;
    } else {
      // @ts-expect-error todo: fix backend types
      const errorCode = result.error.response.data.code;
      toast.error(getErrorMessage({code: errorCode, name: '', message: ''}));
    }
  };

  const validateInput = (value: string, name: string) => {
    let errorMessage = '';

    if (name === 'email') {
      const validationResult = validateEmail(value);
      if (!validationResult.isValid) {
        errorMessage = validationResult.errorMessage || validationErrors.EMAIL_INVALID;
      }
    }

    if (name === 'password') {
      const validationResult = validateLoginPassword(value);
      if (!validationResult.isValid) {
        errorMessage = validationResult.errorMessage || validationErrors.PASSWORD_INVALID;
      }
    }

    return errorMessage;
  };

  const onInputChange = (value: string, name?: string) => {
    if (name) {
      setData({...data, [name]: value});
      const errorMessage = validateInput(value, name);
      setErrors({...errors, [name]: errorMessage});
    }
  };

  return {
    type: 'render',
    data: {
      onLogin,
      isLoading: state.isLoading,
      data,
      errors,
      isSubmitDisabled,
      onInputChange,
    },
  };
};

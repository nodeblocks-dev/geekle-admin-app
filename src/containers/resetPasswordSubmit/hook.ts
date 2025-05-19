import {useEffect, useState} from 'react';

import {errorMessages} from '../../constants';
import {routes} from '../../routes';
import {AppMiddleware, AppState, Toast} from '../../types/common';
import {getErrorMessage} from '../../utils/common';
import {validatePassword} from '../../utils/validation/common';
import {PasswordValidator} from '../../utils/validation/passwordValidator';
import {ResultRender} from '../types';
import {ResetPasswordSubmitResultData} from './types';

export const useResetPasswordSubmitPage = (
  state: AppState,
  middleware: AppMiddleware,
  toast: Toast,
): ResultRender<ResetPasswordSubmitResultData> => {
  const searchParams = new URLSearchParams(window.location.search);
  const email = (searchParams.get('email') || '').replace(' ', '+');
  const expiredAt = Number(searchParams.get('expiredAt') || 0);
  const isExpired = expiredAt > new Date().getTime();

  useEffect(() => {
    if (isExpired) {
      toast.error(errorMessages.LINK_EXPIRED);
      middleware.redirect(routes.login);
    }
  }, [isExpired, middleware, toast]);

  const [data, setData] = useState({
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({
    password: '',
    confirmPassword: '',
  });

  const isSubmitDisabled =
    Object.values(data).some(value => value === '') || Object.values(errors).some(value => value !== '');

  function validateInput(value: string, name?: string) {
    let errorMessage = '';

    if (name === 'password') {
      const validationResult = validatePassword(value);
      if (!validationResult.isValid) {
        errorMessage = validationResult.errors[0] || '';
      }
    }

    if (name === 'confirmPassword') {
      const validationResult = validatePassword(data.password, value);
      if (!validationResult.isValid) {
        errorMessage = validationResult.errors[0] || '';
      }
    }

    return errorMessage;
  }

  function onInputChange(value: string, name?: string) {
    if (name) setData({...data, [name]: value});

    const errorMessage = validateInput(value, name);
    if (name) setErrors({...errors, [name]: errorMessage});
  }

  const onSubmitResetPassword = async (password: string, repeatPassword: string) => {
    if (!password || !repeatPassword) {
      toast.error(errorMessages.ALL_FIELDS_REQUIRED);
      return;
    }
    const passwordValidationResult = new PasswordValidator(repeatPassword).validate(password);
    if (!passwordValidationResult.isValid) {
      toast.error(passwordValidationResult.errors[0]);
      return;
    }
    const res = await middleware.onResetPasswordSubmit({
      password,
      token: state.resetPasswordToken,
    });
    if (res.ok) {
      await middleware.onActionLogin({email, password});
      middleware.onSuccessLogin(routes.resetPasswordSuccess);
    } else {
      // @ts-expect-error todo: change type
      const {code, message} = res.error.response.data;
      toast.error(getErrorMessage({code, message, name: 'resetPasswordSubmit'}));
    }
  };

  return {
    type: 'render',
    data: {
      onSubmitResetPassword,
      data,
      errors,
      isSubmitDisabled,
      onInputChange,
    },
  };
};

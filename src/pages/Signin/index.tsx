import './styles.css';

import {Typography} from '@basaldev/blocks-frontend-framework';
import {SignInBlock} from '@nodeblocks/frontend-signin-block';
import React from 'react';

import {routes} from '../../routes';

export type LoginPageProps = {
  isLoading: boolean;
  intendedUrl?: string;
  error: string;
  onLogin: (loginFormData: {email: string; password: string}) => Promise<void>;
  onSuccessLogin: (redirect?: string) => void;
};

type LoginFormData = {
  email: string;
  password: string;
};

export function SigninPage({onLogin, onSuccessLogin, isLoading, error}: LoginPageProps) {
  const handleLoginSubmit = async (data: LoginFormData) => {
    const {email, password} = data;
    await onLogin({email, password});
    onSuccessLogin(routes.applications);
  };

  return (
    <>
      <SignInBlock
        onSignIn={handleLoginSubmit}
        className="sign-in-block"
        showResetPassword={true}
        showSignUp={false}
        showTitle={true}
        fieldOptions={{
          SignInTitle: {
            content: 'ログイン',
          },
          EmailField: {
            label: 'メールアドレス',
            placeholder: 'メールアドレスを入力',
          },
          PasswordField: {
            label: 'パスワード',
            placeholder: 'パスワードを入力',
            errorText: error ? error : undefined,
          },
          ResetPassword: {
            content: (
              <a href={routes.resetPasswordRequest}>
                <Typography type="paragraph" color="link" size="S">
                  パスワードを忘れた方
                </Typography>
              </a>
            ),
          },
          LoginButton: {
            disable: isLoading,
            children: <React.Fragment>ログイン</React.Fragment>,
          },
        }}
      />
    </>
  );
}

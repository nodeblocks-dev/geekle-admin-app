import React from 'react';
import {SignInBlock} from '@nodeblocks/frontend-sign-in-block';
import {Typography} from '@basaldev/blocks-frontend-framework';
import './styles.css';
import {routes} from '../../routes';
export interface LoginPageProps {
  isLoading: boolean;
  intendedUrl?: string;
  hasError: boolean;
  onActionLogin: (loginFormData: {
    email: string;
    password: string;
  }) => Promise<void>;
  onSuccessLogin: (redirect?: string) => void;
}

export function LoginPage({
  onActionLogin,
  onSuccessLogin,
  isLoading,
  hasError,
}: LoginPageProps) {
  const handleLoginSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.target as HTMLFormElement);
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    onActionLogin({email, password});
    onSuccessLogin(routes.applications);
  };

  return (
    <>
      <SignInBlock
        //todo: refactor this code types
        onSubmit={handleLoginSubmit as unknown as () => void}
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
            errorText: hasError ? 'パスワードが間違ってます' : undefined,
          },
          ResetPassword: {
            content: (
              <a href={routes.applications}>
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

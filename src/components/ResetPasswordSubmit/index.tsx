import './styles.css';

import {ResetPassword} from '@nodeblocks/frontend-reset-password-block';

type FormValues = {
  password: string;
  confirmPassword: string;
};

export type ResetPasswordSubmitPageProps = {
  onSubmitResetPassword: (password: string, repeatPassword: string) => void;
  data: {
    password: string;
    confirmPassword: string;
  };
  errors: {
    password: string;
    confirmPassword: string;
  };
  isSubmitDisabled: boolean;
  onInputChange: (value: string, name?: string) => void;
};

export function ResetPasswordSubmitPage({
  onSubmitResetPassword,
  data,
  errors,
  isSubmitDisabled,
  onInputChange,
}: ResetPasswordSubmitPageProps) {
  const handleSubmitResetPassword = (data: FormValues) => {
    onSubmitResetPassword(data.password, data.confirmPassword);
  };

  return (
    <ResetPassword<FormValues>
      className="reset-password-wrapper"
      viewType="confirm_password"
      onResetPassword={handleSubmitResetPassword}
      fieldOptions={{
        Title: {
          content: 'パスワードの再設定',
        },
        PasswordField: {
          label: '新しいパスワード',
          placeholder: '新しいパスワードを入力',
          onChange: onInputChange,
          errorText: errors.password,
          // @ts-expect-error todo: fix backend types
          value: data.password,
        },
        ConfirmPasswordField: {
          label: '新しいパスワードを再入力',
          placeholder: '新しいパスワードを再入力',
          onChange: onInputChange,
          errorText: errors.confirmPassword,
          // @ts-expect-error todo: fix backend types
          value: data.confirmPassword,
        },
        ResetPasswordButton: {
          children: '送信',
          disable: isSubmitDisabled,
        },
      }}
      showGoto={false}
    ></ResetPassword>
  );
}

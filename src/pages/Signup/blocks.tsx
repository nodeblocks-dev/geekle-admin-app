import {Typography} from '@basaldev/blocks-frontend-framework';
import {NBError} from '@basaldev/nodeblocks-frontend-domain-matching-app/dist/types';
import {TextFormField} from '@nodeblocks/frontend-sign-up-block';
import {useState} from 'react';

import {errorMessages} from '../../constants';

export type EmailBlockProps = {
  email: string;
};

export const EmailBlock = ({email}: EmailBlockProps) => {
  return (
    <div className="signup-email-block">
      <Typography size="S" weight="bold" color="mid-emphasis">
        メールアドレス
      </Typography>
      <Typography size="M" color="mid-emphasis">
        {email}
      </Typography>
    </div>
  );
};

export const NameField = () => {
  return (
    <div className="signup-password-fields">
      <TextFormField
        name="name"
        label="氏名"
        isRequired
        placeholder="氏名を入力"
        inputType="text"
        labelWeight="bold"
      />
    </div>
  );
};

export type PasswordFieldProps = {
  hasError: boolean;
  error: NBError | null;
};

export const PasswordField = ({hasError, error}: PasswordFieldProps) => {
  const [showPassword, setShowPassword] = useState(false);

  const handleShowPasswordClick = () => {
    setShowPassword(prev => !prev);
  };

  return (
    <div className="signup-password-fields">
      <TextFormField
        name="password"
        label="パスワード"
        isRequired
        placeholder=""
        inputType="password"
        labelWeight="bold"
        showPassword={showPassword}
        onShowPasswordClick={handleShowPasswordClick}
      />
      <TextFormField
        name="repeatPassword"
        label="パスワード再入力"
        isRequired
        placeholder=""
        inputType="password"
        labelWeight="bold"
        showPassword={showPassword}
        onShowPasswordClick={handleShowPasswordClick}
      />
      {hasError && (
        <Typography size="S" color="error">
          {errorMessages[error?.code as keyof typeof errorMessages] ||
            errorMessages.COMMON_ERROR}
        </Typography>
      )}
    </div>
  );
};

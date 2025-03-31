import './styles.css';

import {Button, Typography} from '@basaldev/blocks-frontend-framework';
import {type api} from '@basaldev/blocks-frontend-sdk';
import {Settings} from '@nodeblocks/frontend-settings-block';
import React, {useState} from 'react';

import {SettingsChangePasswordModal, SettingsCommonFieldModal} from './blocks';

type SettingsPageProps = {
  user: api.UserResponse;
  onNameChange: (name: string) => void;
  onEmailChange: (email: string) => void;
  onPhoneChange: (phone: string) => void;
  onPasswordChange: (password: string, newPassword: string, repeatPassword: string) => void;
};

export type ModalType = 'name' | 'password' | 'email' | 'phone';

const modalTexts = {
  title: {
    name: 'プロフィール名を編集',
    password: 'パスワードを編集',
    email: 'メールアドレスを編集',
    phone: '電話番号を編集',
  },
  label: {
    name: 'プロフィール名',
    password: 'パスワード',
    email: 'メールアドレス',
    phone: '電話番号',
  },
};

export const SettingsPage = ({
  user,
  onNameChange,
  onEmailChange,
  onPhoneChange,
  onPasswordChange,
}: SettingsPageProps) => {
  const [isModalOpen, setIsModalOpen] = useState<ModalType | undefined>(undefined);
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showRepeatPassword, setShowRepeatPassword] = useState(false);
  const [modalValue, setModalValue] = useState('');

  const onSubmitCommonField = (value: string) => {
    if (isModalOpen === 'name') {
      onNameChange(value);
    } else if (isModalOpen === 'email') {
      onEmailChange(value);
    } else if (isModalOpen === 'phone') {
      onPhoneChange(value);
    }
  };

  const onCloseModal = () => {
    setShowPassword(false);
    setShowNewPassword(false);
    setShowRepeatPassword(false);
    setIsModalOpen(undefined);
  };

  const values = {
    プロフィール名: user.name,
    メールアドレス: user.email,
    電話番号: user.phoneNumber,
    パスワード: '・・・・・・・・・・',
  };

  return (
    <React.Fragment>
      <Settings
        items={[
          {
            icon: 'abc',
            title: 'プロフィール名',
            onClick: () => {
              setModalValue(user.name);
              setIsModalOpen('name');
            },
          },
          {
            icon: 'abc',
            title: 'メールアドレス',
            onClick: () => {
              setModalValue(user.email ?? '');
              setIsModalOpen('email');
            },
          },
          {
            icon: 'abc',
            title: '電話番号',
            onClick: () => {
              setModalValue(user.phoneNumber ?? '');
              setIsModalOpen('phone');
            },
          },
          {
            icon: 'abc',
            title: 'パスワード',
            onClick: () => setIsModalOpen('password'),
          },
        ]}
        title=""
      >
        {({defaultBlocks}) => {
          return {
            blocks: {
              ...defaultBlocks,
              SettingsRow: ({onClick, children}) => {
                return (
                  <div className="settings-row">
                    <Typography size="S" weight="bold">
                      {children}
                    </Typography>
                    <Typography size="S">{values[children as keyof typeof values]}</Typography>
                    <Button onClick={onClick}>編集</Button>
                  </div>
                );
              },
            },
          };
        }}
      </Settings>
      <SettingsCommonFieldModal
        isOpen={!!isModalOpen && isModalOpen !== 'password'}
        onClose={onCloseModal}
        title={modalTexts.title[isModalOpen as keyof typeof modalTexts.title]}
        label={modalTexts.label[isModalOpen as keyof typeof modalTexts.label]}
        onSubmit={onSubmitCommonField}
        defaultValue={modalValue}
      />
      <SettingsChangePasswordModal
        isOpen={!!isModalOpen && isModalOpen === 'password'}
        onClose={onCloseModal}
        onSubmit={onPasswordChange}
        showPassword={showPassword}
        setShowPassword={setShowPassword}
        showNewPassword={showNewPassword}
        setShowNewPassword={setShowNewPassword}
        showRepeatPassword={showRepeatPassword}
        setShowRepeatPassword={setShowRepeatPassword}
      />
    </React.Fragment>
  );
};

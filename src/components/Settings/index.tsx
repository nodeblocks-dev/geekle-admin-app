import './styles.css';

import {Button, Typography} from '@basaldev/blocks-frontend-framework';
import {Settings} from '@nodeblocks/frontend-settings-block';
import React from 'react';

import {UserSettingsData} from '../../containers/userSettings/types';
import {SettingsChangePasswordModal, SettingsCommonFieldModal} from './blocks';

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
  onPasswordChange,
  isModalOpen,
  modalValue,
  onSubmitCommonField,
  handleCloseModal,
  showPassword,
  setShowPassword,
  showNewPassword,
  setShowNewPassword,
  showRepeatPassword,
  setShowRepeatPassword,
  handleOpenModal,
  onInputChange,
  errors,
  data,
}: UserSettingsData) => {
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
            onClick: () => handleOpenModal('name'),
          },
          {
            icon: 'abc',
            title: 'メールアドレス',
            onClick: () => handleOpenModal('email'),
          },
          {
            icon: 'abc',
            title: '電話番号',
            onClick: () => handleOpenModal('phone'),
          },
          {
            icon: 'abc',
            title: 'パスワード',
            onClick: () => handleOpenModal('password'),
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
      {!!isModalOpen && (
        <React.Fragment>
          <SettingsCommonFieldModal
            isOpen={isModalOpen !== 'password'}
            onClose={handleCloseModal}
            title={modalTexts.title[isModalOpen as keyof typeof modalTexts.title]}
            label={modalTexts.label[isModalOpen as keyof typeof modalTexts.label]}
            onSubmit={onSubmitCommonField}
            defaultValue={modalValue}
            onInputChange={onInputChange(isModalOpen)}
            error={errors[isModalOpen]}
            value={data[isModalOpen]}
          />
          <SettingsChangePasswordModal
            isOpen={isModalOpen === 'password'}
            onClose={handleCloseModal}
            onSubmit={onPasswordChange}
            showPassword={showPassword}
            setShowPassword={setShowPassword}
            showNewPassword={showNewPassword}
            setShowNewPassword={setShowNewPassword}
            showRepeatPassword={showRepeatPassword}
            setShowRepeatPassword={setShowRepeatPassword}
            onInputChange={onInputChange}
            password={data.password}
            newPassword={data.newPassword}
            repeatPassword={data.repeatPassword}
            passwordError={errors.password}
            newPasswordError={errors.newPassword}
            repeatPasswordError={errors.repeatPassword}
          />
        </React.Fragment>
      )}
    </React.Fragment>
  );
};

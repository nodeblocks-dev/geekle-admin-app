import {Button, Modal, Typography} from '@basaldev/blocks-frontend-framework';
import {useState} from 'react';

import cx from '../../utils/cx';

export type HeaderBlockProps = {
  name: string;
  isLocked: boolean;
  color: 'white' | 'gray';
};

export const HeaderBlock = ({name, isLocked, color}: HeaderBlockProps) => {
  return (
    <div className="user-header-wrapper">
      <Typography weight="bold" size="2XL" type="heading">
        {name}
      </Typography>
      <div>
        <div>
          <Typography weight="bold" size="S">
            ステータス
          </Typography>
        </div>
        <div className={cx('user-status-block', color)}>
          <Typography size="S">{isLocked ? '利用停止' : '利用中'}</Typography>
        </div>
      </div>
    </div>
  );
};

export type UserPageFooterProps = {
  name: string;
  isLocked: boolean;
  onLock: () => void;
  onUnlock: () => void;
};

export const UserPageFooter = ({
  name,
  isLocked,
  onLock,
  onUnlock,
}: UserPageFooterProps) => {
  const [isModalOpen, setIsModalOpen] = useState<ModalType>(undefined);

  const handleLockModal = () => {
    setIsModalOpen('lock');
  };

  const handleUnlockModal = () => {
    setIsModalOpen('unlock');
  };

  const handleCloseModal = () => {
    setIsModalOpen(undefined);
  };

  return (
    <div className="user-page-footer">
      <Button
        width="XL"
        onClick={isLocked ? handleUnlockModal : handleLockModal}
      >
        <span className="material-symbols-outlined">
          {isLocked ? 'restart_alt' : 'block'}
        </span>
        {isLocked ? '利用再会' : '利用停止'}
      </Button>
      <MemberActionModal
        open={isModalOpen}
        onClose={handleCloseModal}
        name={name}
        onLock={onLock}
        onUnlock={onUnlock}
      />
    </div>
  );
};

type ModalType = 'lock' | 'unlock' | undefined;

export type MemberActionModalProps = {
  open: ModalType;
  onClose: () => void;
  name: string;
  onLock: () => void;
  onUnlock: () => void;
};

export const MemberActionModal = ({
  open,
  onClose,
  name,
  onLock,
  onUnlock,
}: MemberActionModalProps) => {
  const handleLock = () => {
    onLock();
    onClose();
  };

  const handleUnlock = () => {
    onUnlock();
    onClose();
  };
  return (
    <Modal
      displayModal={open !== undefined}
      title={
        open === 'lock'
          ? `${name}の利用を停止しますか？`
          : `${name}の利用を再開しますか？`
      }
      contentFill="fill0"
      headerAlign="center"
      contentAlign="center"
      actionItems={[
        {
          actionItemType: 'modalButtonPair',
          layout: 'horizontal',
          button2: {
            label: 'キャンセル',
            onClick: onClose,
            variant: 'outline',
            size: 'M',
            textWeight: 'normal',
          },
          button1: {
            label: open === 'lock' ? '利用停止' : '利用再開',
            onClick: open === 'lock' ? handleLock : handleUnlock,
            variant: 'solid',
            colorType: open === 'lock' ? 'danger' : 'primary',
            size: 'M',
            textWeight: 'normal',
          },
        },
      ]}
      size="M"
    />
  );
};

import './styles.css';

import {type api} from '@basaldev/blocks-frontend-sdk';
import {ViewOrganization} from '@nodeblocks/frontend-view-organization';
import React from 'react';

import {HeaderBlock, UserPageFooter} from './blocks';

export type UserPageProps = {
  user: api.UserResponse;
  onLock: () => void;
  onUnlock: () => void;
};

export function UserPage({user, onLock, onUnlock}: UserPageProps) {
  const clientInfo = [
    {
      key: '氏名',
      value: `${user.name}`,
    },
    {
      key: '住所',
      value: user.addressLine1 || '-',
    },
    {
      key: '連絡先電話番号',
      value: user.phoneNumber || '-',
    },
    {
      key: '職歴',
      value: '-',
    },
    {
      key: 'フロントエンド技術',
      value: '-',
    },
    {
      key: 'バックエンド技術',
      value: '-',
    },
    {
      key: 'データベース技術',
      value: '-',
    },
    {
      key: 'DevOpsツール',
      value: '-',
    },
    {
      key: 'インフラ',
      value: '-',
    },
    {
      key: '希望報酬タイプ',
      value: '-',
    },
    {
      key: '希望報酬額',
      value: '-',
    },
  ];

  return (
    <React.Fragment>
      <div className="user-page-container">
        <HeaderBlock
          name={user?.name || ''}
          isLocked={!!user.isLocked}
          color={user.isLocked ? 'gray' : 'white'}
        />
        <ViewOrganization
          gap="6XS"
          blockOrder={['corporateInformation']}
          defaultTagIcon={'hide_source'}
        >
          {({defaultBlocks, blockOrder}) => {
            //todo: fix type
            // eslint-disable-next-line @typescript-eslint/ban-ts-comment
            //@ts-ignore
            const defaultInfoBlock = defaultBlocks.corporateInformation;
            const corporateInformation = defaultInfoBlock
              ? {
                  ...defaultInfoBlock,
                  props: {
                    ...defaultInfoBlock.props,
                    icon: '',
                    data: clientInfo,
                    label: `登録日 : ${new Date(user.createdAt || '').toLocaleDateString()}`,
                  },
                }
              : {};

            return {
              blocks: {
                ...defaultBlocks,
                corporateInformation: corporateInformation,
              },
              blockOrder: blockOrder,
            };
          }}
        </ViewOrganization>
      </div>
      <UserPageFooter
        name={user?.name}
        isLocked={!!user.isLocked}
        onLock={onLock}
        onUnlock={onUnlock}
      />
    </React.Fragment>
  );
}

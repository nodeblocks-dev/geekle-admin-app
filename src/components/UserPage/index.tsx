import './styles.css';

import {ViewOrganization} from '@nodeblocks/frontend-view-organization-block';
import {Attribute, Category} from '@nodeblocks/matching-app-domain/dist/types/catalog';
import React, {useMemo} from 'react';

import {CustomUser, UserCustomFields} from '../../types/user';
import {formatDate} from '../../utils/dateFormatter';
import {HeaderBlock, UserPageFooter} from './blocks';

export type UserPageProps = {
  user: CustomUser;
  attributes: Attribute[];
  categories: Category[];
  onLock: () => void;
  onUnlock: () => void;
};

export function UserPage({user, attributes, categories, onLock, onUnlock}: UserPageProps) {
  const customFields = user.customFields as UserCustomFields;
  // Helper function to get skill display names by group
  const getSkillsByGroup = useMemo(() => {
    if (!customFields?.skills || !attributes.length) return {};

    const skillsAttribute = attributes.find(attr => attr.name === 'skills');
    if (!skillsAttribute) return {};

    const skillsMap: Record<string, string[]> = {};

    // Group skills by their groupName
    customFields?.skills?.forEach(skillKey => {
      const skillItem = skillsAttribute.items?.find(item => item.key === skillKey);
      if (!skillItem?.groupName) return;
      if (skillItem) {
        if (!skillsMap[skillItem?.groupName]) {
          skillsMap[skillItem?.groupName] = [];
        }
        skillsMap[skillItem?.groupName].push(skillItem.value);
      }
    });

    return skillsMap;
  }, [customFields?.skills, attributes]);

  // Format years of experience
  const formatYearsExperience = useMemo(() => {
    if (!customFields?.years_experience) return '-';

    const yearsExp = customFields.years_experience;
    const entries = Object.entries(yearsExp)
      .filter(([, years]) => years !== null)
      .map(([category, years]) => {
        const categoryObj = categories.find(cat => cat.name === category);
        const categoryName = categoryObj ? categoryObj.description : category;

        let yearsText = '';
        switch (years) {
          case 'lt1':
            yearsText = '1年';
            break;
          case '1-3':
            yearsText = '1-3年';
            break;
          case '3-5':
            yearsText = '3-5年';
            break;
          case '5-10':
            yearsText = '5-10年';
            break;
          case 'gt10':
            yearsText = '10年';
            break;
          default:
            yearsText = years;
        }

        return `${categoryName} (${yearsText})`;
      });

    return entries.join('　、');
  }, [customFields?.years_experience, categories]);

  // Format compensation type
  const formatCompensation = useMemo(() => {
    if (!customFields?.compensation_type || !customFields?.compensation_amount) return {amount: '-'};

    switch (customFields.compensation_type) {
      case 'hour':
        return {
          amount: `時 ${customFields?.compensation_amount}円`,
          type: '時給',
        };
      case 'day':
        return {
          amount: `日 ${customFields?.compensation_amount}円`,
          type: '日給',
        };
      case 'month':
        return {
          amount: `月 ${customFields?.compensation_amount}円`,
          type: '月給',
        };
      case 'year':
        return {
          amount: `年 ${customFields?.compensation_amount}円`,
          type: '年収',
        };
      default:
        return {amount: `${customFields?.compensation_amount}円`, type: '-'};
    }
  }, [customFields?.compensation_type, customFields?.compensation_amount]);

  const clientInfo = [
    {
      key: '氏名',
      value: `${user.name}\n${customFields?.katakana_name || ''}`,
    },
    {
      key: '住所',
      value: `${user.addressLine3 || ''}\n${user.addressLine2 || ''}${user.addressLine1 || ''}`,
    },
    {
      key: '連絡先電話番号',
      value: user.phoneNumber || '-',
    },
    {
      key: '職歴',
      value: formatYearsExperience,
    },
    {
      key: 'フロントエンド技術',
      value: getSkillsByGroup['frontend']?.join(', ') || '-',
    },
    {
      key: 'バックエンド技術',
      value: getSkillsByGroup['backend']?.join(', ') || '-',
    },
    {
      key: 'データベース技術',
      value: getSkillsByGroup['database']?.join(', ') || '-',
    },
    {
      key: 'DevOpsツール',
      value: getSkillsByGroup['devops']?.join(', ') || '-',
    },
    {
      key: 'クラウドプラットフォーム',
      value: getSkillsByGroup['cloud_platform']?.join(', ') || '-',
    },
    {
      key: 'セキュリティ',
      value: getSkillsByGroup['security']?.join(', ') || '-',
    },
    {
      key: 'データサイエンス',
      value: getSkillsByGroup['data_science']?.join(', ') || '-',
    },
    {
      key: 'モバイルアプリ',
      value: getSkillsByGroup['mobile_app']?.join(', ') || '-',
    },
    {
      key: 'テスト/QA',
      value: getSkillsByGroup['test_qa']?.join(', ') || '-',
    },
    {
      key: '希望報酬タイプ',
      value: formatCompensation.type,
    },
    {
      key: '希望報酬額',
      value: formatCompensation.amount,
    },
  ];

  return (
    <React.Fragment>
      <div className="user-page-container">
        <HeaderBlock name={user?.name || ''} isLocked={!!user.isLocked} color={user.isLocked ? 'gray' : 'white'} />
        <ViewOrganization gap="6XS" blockOrder={['corporateInformation']} defaultTagIcon={'hide_source'}>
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
                    label: `登録日 : ${formatDate(user.createdAt)}`,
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
      <UserPageFooter name={user?.name} isLocked={!!user.isLocked} onLock={onLock} onUnlock={onUnlock} />
    </React.Fragment>
  );
}

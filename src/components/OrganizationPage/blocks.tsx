import {Button, Typography} from '@basaldev/blocks-frontend-framework';

import cx from '../../utils/cx';
import {formatDate} from '../../utils/dateFormatter';

export type HeaderBlockProps = {
  companyName: string;
  companyStatus: string;
  color: 'blue' | 'gray';
  applicationDate: string;
  approvalDate?: string;
  onViewOrganization: () => void;
};

export const HeaderBlock = ({
  companyName,
  companyStatus,
  color,
  applicationDate,
  approvalDate,
  onViewOrganization,
}: HeaderBlockProps) => {
  return (
    <div className={'organization-header-container'}>
      <div className="organization-header-row">
        <Typography weight="bold" size="2XL" type="heading">
          {companyName}
        </Typography>
        <div>
          <div>
            <Typography weight="bold" size="S">
              ステータス
            </Typography>
          </div>
          <div className={cx('organization-status-block', color)}>
            <Typography size="S">{companyStatus}</Typography>
          </div>
        </div>
      </div>
      <div className="organization-header-row">
        <div className="organization-header-row-item">
          <Typography size="S" color="low-emphasis">
            申請日 : {formatDate(applicationDate)}
          </Typography>
          <Typography size="S" color="low-emphasis">
            承認日 : {approvalDate ? formatDate(approvalDate) : '-'}
          </Typography>
        </div>
        {approvalDate && (
          <Button size="S" fill="fill0" onClick={onViewOrganization}>
            企業ページを確認
          </Button>
        )}
      </div>
    </div>
  );
};

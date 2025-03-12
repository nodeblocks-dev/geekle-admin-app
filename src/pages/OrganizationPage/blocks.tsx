import {Typography} from '@basaldev/blocks-frontend-framework';

import cx from '../../utils/cx';

export type HeaderBlockProps = {
  companyName: string;
  companyStatus: string;
  color: 'blue' | 'gray';
};

export const HeaderBlock = ({
  companyName,
  companyStatus,
  color,
}: HeaderBlockProps) => {
  return (
    <div className={'organization-header-wrapper'}>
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
  );
};

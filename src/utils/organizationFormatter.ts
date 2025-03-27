import {CapitalRange} from '../types/organization';

export const formatCapitalRange = (value?: CapitalRange): string => {
  if (!value) return '-';
  switch (value) {
    case 'lt1000000':
      return '100万未満';
    case '1000000-3000000':
      return '100万〜300万';
    case '3000000-5000000':
      return '300万〜500万';
    case '5000000-10000000':
      return '500万〜1,000万';
    case 'gt10000000':
      return '1,000万以上';
    default:
      return value;
  }
};

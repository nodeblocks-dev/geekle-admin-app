import {ResultRender} from '../types';
import {ErrorPageResultData} from './types';

export const useErrorPage = (): ResultRender<ErrorPageResultData> => {
  const searchParams = new URLSearchParams(window.location.search);
  const isBlocked = searchParams.get('blocked') === 'true';

  return {
    type: 'render',
    data: {
      isBlocked,
    },
  };
};

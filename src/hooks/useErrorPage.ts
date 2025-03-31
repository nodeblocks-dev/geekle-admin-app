import {ResultRender} from '../types/pages';
import {ErrorPageResultData} from '../types/pages/error';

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

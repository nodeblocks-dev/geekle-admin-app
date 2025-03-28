import {NBError} from '@nodeblocks/matching-app-domain/dist/types';

import {errorMessages} from '../constants';

export const getErrorMessage = (errors: NBError[]) => {
  const last = errors[errors.length - 1];
  if (!last) {
    return '';
  }
  const error = errorMessages[last?.code?.toUpperCase() as keyof typeof errorMessages];
  return error?.length > 0 ? error : errorMessages.COMMON_ERROR;
};

export const getTotalPages = (total: number, pageSize: number) => {
  return Math.ceil(total / pageSize);
};

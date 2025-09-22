import { errorMessages } from "../constants";

export const getErrorMessage = (nbError: Error & { code?: string }) => {
  const errorCode =
    // @ts-expect-error todo: fix backend types
    nbError?.code || nbError?.response?.data?.innerError?.code || nbError?.response?.data?.code;

  const error = errorMessages[errorCode?.toUpperCase() as keyof typeof errorMessages];
  return error?.length ? error : errorMessages.COMMON_ERROR;
};

export const getTotalPages = (total: number, pageSize: number) => {
  return Math.ceil(total / pageSize) || 1;
};

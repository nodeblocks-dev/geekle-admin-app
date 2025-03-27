import {NBError} from '@nodeblocks/matching-app-domain/dist/types';

export type AcceptInvitationResultData = {
  email: string;
  onAcceptInvitation: (name: string, password: string, repeatPassword: string) => Promise<void>;
  hasError: boolean;
  error: NBError;
};

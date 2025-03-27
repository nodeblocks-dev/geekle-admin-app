import {successMessages} from '../../../constants';
import {AppMiddleware, AppState} from '../../../types';
import {AuditStatus} from '../../../types/organization';
import {ResultRender} from '../../../types/pages';
import {OrganizationApplicationShowAdminResultData} from '../../../types/pages/organizationApplicationShowAdmin';

export const useOrganizationApplicationShowAdminPage = (
  state: AppState,
  middleware: AppMiddleware,
  toast: {success: (message: string) => void},
): ResultRender<OrganizationApplicationShowAdminResultData> => {
  const organization = state.organization;
  if (!organization) {
    return {
      type: 'render',
      data: {
        organization,
        onApprove: async () => {},
        onReject: async () => {},
      },
    };
  }

  const orgId = organization.id || '';
  const onApprove = async () => {
    await middleware.onUpdateOrganization({
      orgId,
      payload: {
        auditStatus: AuditStatus.APPROVED,
      },
    });
    toast.success(successMessages.APPROVE_APPLICATION(state.organization?.name || ''));
  };

  const onReject = async () => {
    await middleware.onUpdateOrganization({
      orgId,
      payload: {
        auditStatus: AuditStatus.REJECTED,
      },
    });
    toast.success(successMessages.REJECT_APPLICATION(state.organization?.name || ''));
  };

  return {
    type: 'render',
    data: {
      onApprove,
      onReject,
      organization,
    },
  };
};

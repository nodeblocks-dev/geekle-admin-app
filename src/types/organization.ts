import {type api} from '@basaldev/blocks-frontend-sdk';

export type CapitalRange = 'lt1000000' | '1000000-3000000' | '3000000-5000000' | '5000000-10000000' | 'gt10000000';

export type ApplicationUserInfo = {
  contact_name: string;
  contact_email_address: string;
  contact_phone_number: string;
  agree_to_terms_of_use: boolean;
};

export type SubscriptionStatus =
  | 'trialing'
  | 'active'
  | 'canceled'
  | 'incomplete'
  | 'incomplete_expired'
  | 'past_due'
  | 'unpaid';

export type OrganizationCustomFields = {
  capital_range: CapitalRange;
  representative_person_name: string;
  establishment_year: number;
  establishment_month: number;
  establishment_date: string;
  industry: string;
  industry_category: string;
  business_operations: string;
  upcoming_hiring_positions: string;
  company_registration_form_completed: boolean;
  application_approval_date: string;
  application_user_info: ApplicationUserInfo;
  subscription_status: SubscriptionStatus;
  organization_summary: string;
  payment_customer_id: string;
  subscription_id: string;
  needs_payment_method_setup: boolean;
};
export type CustomOrganization = api.OrganizationResponse<OrganizationCustomFields>;

export enum AuditStatus {
  WAITING_FOR_REVIEW = 'waiting_for_review',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  IN_REVIEW = 'in_review',
  CHANGE_REQUESTED = 'change_requested',
  WAITING_FOR_CHANGE_REVIEW = 'waiting_for_change_review',
}

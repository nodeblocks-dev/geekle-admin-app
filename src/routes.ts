import {serviceEndpoints} from './constants/env';

export const routes = {
  home: '/',
  login: '/login',
  resetPasswordRequest: '/reset-password-request',
  resetPasswordSuccess: '/reset-password-success',
  applications: '/applications',
  organizations: '/organizations',
  users: '/users',
  notFound: '/not-found',
  members: '/members',
  settings: '/settings',
  logout: '/logout',
};

export function organizationDemandUrl(id: string) {
  return `${serviceEndpoints.additionalServices.demand}/organization/${id}`;
}

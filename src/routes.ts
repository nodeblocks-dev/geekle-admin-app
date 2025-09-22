import { serviceEndpoints } from "./constants/env";

export const routes = {
  home: "/",
  login: "/login",
  errorPage: (status: "blocked" | "unexpected" | "notFound") => `/not-found?${status}=true`,
  resetPasswordRequest: "/reset-password-request",
  resetPasswordSuccess: "/reset-password-success",
  applications: "/applications",
  organizations: "/organizations",
  users: "/users",
  notFound: "/not-found",
  blocked: "/not-found?blocked=true",
  members: "/members",
  settings: "/settings",
  logout: "/logout",
};

export function organizationDemandUrl(id: string) {
  return `${serviceEndpoints.additionalServices.demand}/organization/${id}`;
}

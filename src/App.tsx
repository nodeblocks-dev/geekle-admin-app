import { MatchingAppDomain as BaseMatchingAppDomain } from "@nodeblocks/matching-app-domain";
import React from "react";
import { toast, ToastContainer } from "react-toastify";

import { pageSize, successMessages } from "./constants";
import { serviceEndpoints } from "./constants/env";
import {
  AcceptInvitationPage,
  Effects,
  ErrorPage,
  HomePage,
  LoginPage,
  MembersListPage,
  OrganizationApplicationShowAdminPage,
  OrganizationApplicationsListPage,
  OrganizationShowAdminPage,
  OrganizationsListPage,
  ResetPasswordRequestPage,
  ResetPasswordSubmitPage,
  ResetPasswordSuccessPage,
  UserSettingsPage,
  UserShowPage,
  UsersListPage,
} from "./containers";
import { routes } from "./routes";
import { OrganizationCustomFields } from "./types/organization";
import { UserCustomFields } from "./types/user";
import { LoadingScreen } from "./ui-kit/LoadingScreen";
import { Navbar } from "./ui-kit/NavBar";
import cx from "./utils/cx";

const invertNavBarPages = [
  "organization_application_show_admin",
  "organization_show_admin",
  "user_show",
  "notFound",
  "user_settings",
];

const disableLogout = ["login"] as const;

const onBackRedirect = {
  organization_application_show_admin: routes.applications,
  organization_show_admin: routes.organizations,
  user_show: routes.users,
  user_settings: routes.applications,
};

const MatchingAppDomain = BaseMatchingAppDomain<
  unknown,
  OrganizationCustomFields,
  unknown,
  unknown,
  UserCustomFields
>;

function App() {
  return (
    <MatchingAppDomain
      applicationType={["admin"]}
      serviceEndpoints={serviceEndpoints.domain}
      logoutRedirectUrl={routes.login}
      notLoggedInRedirect={routes.login}
      defaultWizardPage="base-info"
      sessionType="local_storage"
      loggedInRedirectUrl={routes.applications}
      pageSize={pageSize}
    >
      {({ state, middleware, updateState }) => {
        if (import.meta.env.DEV) {
          console?.log?.("state", state);
          console?.log?.("middleware", middleware);
        }

        let Page: React.ReactNode;

        switch (state.currentPage) {
          case "home": {
            Page = <HomePage middleware={middleware} />;
            break;
          }
          case "login": {
            Page = <LoginPage state={state} middleware={middleware} toast={toast} />;
            break;
          }
          case "accept_invitation": {
            Page = <AcceptInvitationPage middleware={middleware} toast={toast} />;
            break;
          }
          case "reset_password_request": {
            Page = <ResetPasswordRequestPage middleware={middleware} toast={toast} />;
            break;
          }
          case "reset_password_submit": {
            Page = <ResetPasswordSubmitPage state={state} middleware={middleware} toast={toast} />;
            break;
          }
          case "reset_password_success": {
            Page = <ResetPasswordSuccessPage middleware={middleware} />;
            break;
          }
          case "organization_applications_list": {
            Page = <OrganizationApplicationsListPage state={state} middleware={middleware} />;
            break;
          }
          case "organization_application_show_admin": {
            Page = (
              <OrganizationApplicationShowAdminPage
                state={state}
                middleware={middleware}
                toast={toast}
              />
            );
            break;
          }
          case "organization_list": {
            Page = <OrganizationsListPage state={state} middleware={middleware} />;
            break;
          }
          case "organization_show_admin": {
            Page = <OrganizationShowAdminPage state={state} />;
            break;
          }
          case "members_list": {
            Page = (
              <MembersListPage
                state={state}
                middleware={middleware}
                updateState={updateState}
                toast={toast}
              />
            );
            break;
          }
          case "users_list": {
            Page = <UsersListPage state={state} middleware={middleware} />;
            break;
          }
          case "user_show": {
            Page = (
              <UserShowPage
                state={state}
                middleware={middleware}
                updateState={updateState}
                toast={toast}
              />
            );
            break;
          }
          case "user_settings": {
            Page = <UserSettingsPage state={state} middleware={middleware} toast={toast} />;
            break;
          }
          default: {
            Page = <ErrorPage state={state} />;
            break;
          }
        }

        const titles = {
          organization_application_show_admin: state.organization?.name,
          organization_show_admin: state.organization?.name,
          user_show: state.user?.name,
          user_settings: "アカウント設定",
        };

        const title = invertNavBarPages.includes(state.currentPage)
          ? titles[state.currentPage as keyof typeof titles] || ""
          : "";

        const onBack = () => {
          const route = Object.keys(onBackRedirect).includes(state.currentPage)
            ? onBackRedirect[state.currentPage as keyof typeof onBackRedirect]
            : routes.applications;
          middleware.redirect(route);
        };

        const onLogOut = async () => {
          await middleware.onActionLogout();
          middleware.redirect(routes.logout);
          updateState("loggedInUser", undefined);
          updateState("sessionState", undefined);
          updateState("pagination", undefined);
          toast.success(successMessages.LOGOUT_SUCCESS);
        };

        return (
          <React.Fragment>
            {window && (
              <Effects
                state={state}
                toast={toast}
                middleware={middleware}
                updateState={updateState}
              />
            )}
            <ToastContainer
              position="top-center"
              autoClose={3000}
              hideProgressBar
              newestOnTop={false}
              closeOnClick={true}
              closeButton={false}
              rtl={false}
              pauseOnFocusLoss
              draggable={false}
              pauseOnHover
              icon={false}
              limit={3}
              toastClassName="toast-container"
            />
            <Navbar
              onBack={onBack}
              onRedirect={middleware.redirect}
              onLogout={onLogOut}
              onSuccessLogout={middleware.onSuccessLogout}
              email={state.loggedInUser?.email}
              name={state.loggedInUser?.name}
              title={title}
            />
            <main
              className={cx(
                "main-container",
                invertNavBarPages.includes(state.currentPage) ? "white" : "gray"
              )}
            >
              {!disableLogout.includes(state.currentPage as (typeof disableLogout)[number]) &&
                (state.isLoading || state.currentPage === "launch_screen") && <LoadingScreen />}
              {Page}
            </main>
          </React.Fragment>
        );
      }}
    </MatchingAppDomain>
  );
}

export default App;

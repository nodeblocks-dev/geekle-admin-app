import {MatchingAppDomain} from '@nodeblocks/matching-app-domain';
import React from 'react';
import {toast, ToastContainer} from 'react-toastify';

import {LoadingScreen} from './components/LoadingScreen';
import {Navbar} from './components/NavBar';
import {errorMessages, pageSize, successMessages} from './constants';
import {serviceEndpoints} from './constants/env';
import {ApplicationPage} from './pages/ApplicationPage';
import {ApplicationsList} from './pages/ApplicationsList';
import {ErrorPage} from './pages/Error';
import {MembersList} from './pages/MembersList';
import {OrganizationPage} from './pages/OrganizationPage';
import {OrganizationsList} from './pages/OrganizationsList';
import {ResetPasswordPage} from './pages/ResetPassword';
import {ResetPasswordSubmitPage} from './pages/ResetPasswordSubmit';
import {ResetPasswordSuccessPage} from './pages/ResetPasswordSuccess';
import {SettingsPage} from './pages/Settings';
import {SigninPage} from './pages/Signin';
import {SignupPage} from './pages/Signup';
import {UserPage} from './pages/UserPage';
import {UsersList} from './pages/UsersList';
import {routes} from './routes';
import type {CustomOrganization} from './types/organization';
import {AuditStatus} from './types/organization';
import {CustomUser} from './types/user';
import {getErrorMessage, getTotalPages} from './utils/common';
import cx from './utils/cx';

const invertNavBarPages = [
  'organization_application_show_admin',
  'organization_show_admin',
  'user_show',
  'notFound',
  'user_settings',
];

const onBackRedirect = {
  organization_application_show_admin: routes.applications,
  organization_show_admin: routes.organizations,
  user_show: routes.users,
  user_settings: routes.applications,
};

function App() {
  return (
    <MatchingAppDomain
      applicationType={['admin']}
      serviceEndpoints={serviceEndpoints.domain}
      logoutRedirectUrl="/login"
      notLoggedInRedirect="/login"
      defaultWizardPage="base-info"
      sessionType="local_storage"
      loggedInRedirectUrl={routes.applications}
      pageSize={pageSize}
    >
      {({state, middleware}) => {
        if (import.meta.env.DEV) {
          console?.log?.('state', state);
          console?.log?.('middleware', middleware);
        }

        let Page = null;
        const isLoggedIn = middleware.isLoggedIn();

        switch (state.currentPage) {
          case 'home': {
            if (isLoggedIn) middleware.redirect(routes.applications);
            else middleware.redirect(routes.login);
            break;
          }
          case 'login': {
            if (isLoggedIn) {
              middleware.redirect(state.intendedUrl || routes.applications);
            }

            const onLogin = async (email: string, password: string) => {
              await middleware.onActionLogin({email, password});
              middleware.onSuccessLogin(state.intendedUrl || routes.applications);
            };

            Page = (
              <SigninPage
                error={getErrorMessage(state.errors)}
                isLoading={state.isLoading}
                onLogin={onLogin}
                intendedUrl={state.intendedUrl}
              />
            );
            break;
          }

          case 'accept_invitation': {
            const path = window.location.pathname?.split('/');
            const token = path[path.length - 1];
            const invitationId = path[path.length - 2];

            if (!token || !invitationId) {
              toast.error(getErrorMessage(state.errors));
              middleware.redirect(routes.notFound);
              return;
            }

            const onAcceptInvitation = async (name: string, password: string, repeatPassword: string) => {
              if (!name || !password || !repeatPassword) {
                middleware.updateState('hasError', true);
                middleware.updateState('errors', [
                  ...state.errors,
                  {
                    code: 'ALL_FIELDS_REQUIRED',
                    error: new Error(errorMessages.ALL_FIELDS_REQUIRED),
                    message: errorMessages.ALL_FIELDS_REQUIRED,
                  },
                ]);
                return;
              }
              if (password !== repeatPassword) {
                middleware.updateState('hasError', true);
                middleware.updateState('errors', [
                  ...state.errors,
                  {
                    code: 'PASSWORD_NOT_MATCH',
                    error: new Error(errorMessages.PASSWORD_NOT_MATCH),
                    message: errorMessages.PASSWORD_NOT_MATCH,
                  },
                ]);
                return;
              }
              const res = await middleware.onAcceptInvitation({
                invitationId: invitationId,
                name: name,
                password: password,
                token: token,
                typeId: '100',
              });
              if (res) {
                toast.success(successMessages.ACCOUNT_CREATED);
                middleware.redirect(routes.login);
              } else {
                toast.error(getErrorMessage(state.errors));
              }
            };

            const searchParams = new URLSearchParams(window.location.search);
            const email = searchParams.get('email') || '';
            Page = (
              <SignupPage
                email={email}
                onAcceptInvitation={onAcceptInvitation}
                hasError={state.hasError}
                error={state.errors?.slice(-1)[0]}
              />
            );
            break;
          }
          case 'reset_password_request': {
            const onResetPassword = async (email: string) => {
              const res = await middleware.onRequestPasswordChange(email);
              if (res) {
                toast.success(successMessages.PASSWORD_RESET_REQUESTED);
                middleware.redirect(routes.login);
              } else {
                toast.error(getErrorMessage(state.errors));
              }
            };

            Page = <ResetPasswordPage onResetPassword={onResetPassword} />;
            break;
          }
          case 'reset_password_submit': {
            const onSubmitResetPassword = async (password: string, repeatPassword: string) => {
              if (!password || !repeatPassword) {
                toast.error(errorMessages.ALL_FIELDS_REQUIRED);
                return;
              }
              if (password !== repeatPassword) {
                toast.error(errorMessages.PASSWORD_NOT_MATCH);
                return;
              }
              const res = await middleware.onResetPasswordSubmit({
                password,
                token: state.resetPasswordToken,
              });
              if (res) {
                middleware.redirect(routes.resetPasswordSuccess);
              } else {
                toast.error(getErrorMessage(state.errors));
              }
            };
            Page = <ResetPasswordSubmitPage onSubmitResetPassword={onSubmitResetPassword} />;
            break;
          }
          case 'reset_password_success': {
            const onRedirect = () => {
              middleware.redirect(routes.login);
            };

            Page = <ResetPasswordSuccessPage onRedirect={onRedirect} />;
            break;
          }

          case 'organization_applications_list': {
            const searchParams = new URLSearchParams(window.location.search);
            const page = searchParams.get('page') ? Number(searchParams.get('page')) : 1;

            const tab = (searchParams.get('tab') as AuditStatus) || AuditStatus.WAITING_FOR_REVIEW;

            const onTabChange = (tab: string) => {
              middleware.redirect(`${routes.applications}?tab=${tab}`);
            };

            const onRowClick = (id: string) => {
              middleware.redirect(`${routes.applications}/${id}`);
            };

            Page = (
              <ApplicationsList
                isLoading={state.isLoading}
                organizations={state.organizations || []}
                isMenuOpen={state.isMenuOpen}
                onMenuOpen={middleware.onActionToggleMenu}
                tab={tab}
                onTabChange={onTabChange}
                onRowClick={onRowClick}
                pagination={{
                  currentPage: page,
                  //todo: fix type
                  totalPages: getTotalPages(
                    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                    //@ts-expect-error
                    state.pagination?.organizations?.total || 0,
                    state.pageSize?.organizationApplicationList || 0,
                  ),
                  onPageChange: (page: number) => middleware.redirect(`${routes.applications}?page=${page}&tab=${tab}`),
                }}
              />
            );
            break;
          }
          case 'organization_application_show_admin': {
            const orgId = state.organization?.id;
            if (!orgId) {
              Page = <LoadingScreen />;
            } else {
              const onApprove = async () => {
                await middleware.onUpdateOrganization({
                  orgId: orgId,
                  payload: {
                    auditStatus: AuditStatus.APPROVED,
                  },
                });
                toast.success(successMessages.APPROVE_APPLICATION(state.organization?.name || ''));
              };

              const onReject = async () => {
                await middleware.onUpdateOrganization({
                  orgId: orgId,
                  payload: {
                    auditStatus: AuditStatus.REJECTED,
                  },
                });
                toast.success(successMessages.REJECT_APPLICATION(state.organization?.name || ''));
              };

              Page = (
                <ApplicationPage
                  //todo: fix type
                  organization={state.organization as CustomOrganization}
                  onApprove={onApprove}
                  onReject={onReject}
                />
              );
            }
            break;
          }
          case 'organization_list': {
            const searchParams = new URLSearchParams(window.location.search);
            const page = searchParams.get('page') ? Number(searchParams.get('page')) : 1;

            const onActionClick = (id: string) => {
              middleware.redirect(`${routes.applications}/${id}`);
            };
            const onRowClick = (id: string) => {
              middleware.redirect(`${routes.organizations}/${id}`);
            };

            Page = (
              <OrganizationsList
                isLoading={state.isLoading}
                organizations={state.organizations as CustomOrganization[]}
                isMenuOpen={state.isMenuOpen}
                onMenuOpen={middleware.onActionToggleMenu}
                onRowClick={onRowClick}
                onActionClick={onActionClick}
                pagination={{
                  currentPage: page,
                  //todo: fix type
                  totalPages: Math.ceil(
                    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                    //@ts-expect-error
                    state.pagination?.organizations?.total / state.pageSize?.organizationApplicationList,
                  ),
                  onPageChange: (page: number) => middleware.redirect(`${routes.organizations}?page=${page}`),
                }}
              />
            );
            break;
          }
          case 'organization_show_admin': {
            const orgId = state.organization?.id;
            if (!orgId) {
              Page = <LoadingScreen />;
            } else {
              Page = <OrganizationPage organization={state.organization as CustomOrganization} />;
            }
            break;
          }
          case 'members_list': {
            const searchParams = new URLSearchParams(window.location.search);
            const page = searchParams.get('page') ? Number(searchParams.get('page')) : 1;

            const onInvite = async (email: string) => {
              const res = await middleware.onCreateInvitation(email);
              if (res) {
                toast.success(successMessages.INVITATION_SENT);
                return;
              }
              toast.error(getErrorMessage(state.errors));
            };

            const onLock = async (id: string, name: string) => {
              const res = await middleware.onLockUser(id);
              if (res) {
                middleware.updateState(
                  'users',
                  state.users?.map(user => {
                    if (user.id === id) {
                      return {
                        ...user,
                        isLocked: true,
                      };
                    }
                    return user;
                  }),
                );
                toast.success(successMessages.USER_LOCKED(name));
              } else {
                toast.error(getErrorMessage(state.errors));
              }
            };

            const onUnlock = async (id: string, name: string) => {
              const res = await middleware.onUnlockUser(id);
              if (res) {
                middleware.updateState(
                  'users',
                  state.users?.map(user => {
                    if (user.id === id) {
                      return {
                        ...user,
                        isLocked: false,
                      };
                    }
                    return user;
                  }),
                );
                toast.success(successMessages.USER_UNLOCKED(name));
              } else {
                toast.error(getErrorMessage(state.errors));
              }
            };

            Page = (
              <MembersList
                userId={state.loggedInUser?.id || ''}
                isMenuOpen={state.isMenuOpen}
                onMenuOpen={middleware.onActionToggleMenu}
                members={state.users || []}
                onInvite={onInvite}
                onLock={onLock}
                onUnlock={onUnlock}
                pagination={{
                  currentPage: page,
                  //todo: fix type
                  totalPages: getTotalPages(
                    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                    //@ts-expect-error
                    state.pagination?.users?.total || 0,
                    state.pageSize?.usersList || 0,
                  ),
                  onPageChange: (page: number) => middleware.redirect(`${routes.members}?page=${page}`),
                }}
              />
            );
            break;
          }
          case 'users_list': {
            const searchParams = new URLSearchParams(window.location.search);
            const page = searchParams.get('page') ? Number(searchParams.get('page')) : 1;

            Page = (
              <UsersList
                isMenuOpen={state.isMenuOpen}
                onMenuOpen={middleware.onActionToggleMenu}
                members={state.users || []}
                onRedirect={middleware.redirect}
                pagination={{
                  currentPage: page,
                  //todo: fix type
                  totalPages: getTotalPages(
                    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                    //@ts-expect-error
                    state.pagination?.users?.total || 0,
                    state.pageSize?.usersList || 0,
                  ),
                  onPageChange: (page: number) => middleware.redirect(`${routes.users}?page=${page}`),
                }}
              />
            );
            break;
          }
          case 'user_show': {
            const user = state.user;
            if (!user) {
              Page = <LoadingScreen />;
              break;
            }

            const onLock = async () => {
              const res = await middleware.onLockUser(user.id, true);
              if (res) {
                middleware.updateState('user', {
                  ...user,
                  isLocked: true,
                });
                toast.success(successMessages.USER_LOCKED(user.name));
              } else {
                toast.error(getErrorMessage(state.errors));
              }
            };

            const onUnlock = async () => {
              const res = await middleware.onUnlockUser(user.id, true);
              if (res) {
                middleware.updateState('user', {
                  ...user,
                  isLocked: false,
                });
                toast.success(successMessages.USER_UNLOCKED(user.name));
              } else {
                toast.error(getErrorMessage(state.errors));
              }
            };

            Page = (
              <UserPage
                user={user as CustomUser}
                attributes={state.attributes || []}
                categories={state.categories || []}
                onLock={onLock}
                onUnlock={onUnlock}
              />
            );
            break;
          }
          case 'user_settings': {
            const user = state.loggedInUser;
            if (!user) {
              Page = <LoadingScreen />;
              return;
            }

            const onNameChange = async (name: string) => {
              const res = await middleware.onUpdateUser({
                name: name,
              });
              if (res) {
                toast.success(successMessages.NAME_CHANGED);
              } else {
                toast.error(getErrorMessage(state.errors));
              }
            };

            const onEmailChange = async (email: string) => {
              const res = await middleware.onChangeEmail(email);
              if (res) {
                toast.success(successMessages.EMAIL_CHANGED);
              } else {
                toast.error(getErrorMessage(state.errors));
              }
            };

            const onPhoneChange = async (phone: string) => {
              const res = await middleware.onUpdateUser({
                phoneNumber: phone,
              });
              if (res) {
                toast.success(successMessages.PHONE_CHANGED);
              } else {
                toast.error(getErrorMessage(state.errors));
              }
            };

            const onPasswordChange = async (password: string, newPassword: string, repeatPassword: string) => {
              if (newPassword !== repeatPassword) {
                toast.error(errorMessages.PASSWORD_NOT_MATCH);
                return;
              }
              const res = await middleware.onChangePassword({
                id: user.id,
                newPassword: newPassword,
                password: password,
              });
              if (res) {
                toast.success(successMessages.PASSWORD_CHANGED);
              } else {
                toast.error(getErrorMessage(state.errors));
              }
            };

            Page = (
              <SettingsPage
                user={user}
                onNameChange={onNameChange}
                onEmailChange={onEmailChange}
                onPhoneChange={onPhoneChange}
                onPasswordChange={onPasswordChange}
              />
            );
            break;
          }
          default:
            Page = <ErrorPage />;
            break;
        }

        const titles = {
          organization_application_show_admin: state.organization?.name,
          organization_show_admin: state.organization?.name,
          user_show: state.user?.name,
          user_settings: 'アカウント設定',
        };

        const title = invertNavBarPages.includes(state.currentPage)
          ? titles[state.currentPage as keyof typeof titles] || ''
          : '';

        const onBack = () => {
          const route = Object.keys(onBackRedirect).includes(state.currentPage)
            ? onBackRedirect[state.currentPage as keyof typeof onBackRedirect]
            : routes.applications;
          middleware.redirect(route);
        };

        const onLogout = async () => {
          await middleware.onActionLogout();
          //todo: remove it
          middleware.updateState('loggedInUser', {
            id: '',
            name: '',
            email: '',
            phoneNumber: '',
          });
        };

        return (
          <React.Fragment>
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
              onLogout={onLogout}
              onSuccessLogout={middleware.onSuccessLogout}
              email={state.loggedInUser?.email}
              name={state.loggedInUser?.name}
              title={title}
            />

            <main className={cx('main-container', invertNavBarPages.includes(state.currentPage) ? 'white' : 'gray')}>
              {state.isLoading && <LoadingScreen />}
              {Page}
            </main>
          </React.Fragment>
        );
      }}
    </MatchingAppDomain>
  );
}

export default App;

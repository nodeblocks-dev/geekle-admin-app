import {MatchingAppDomain} from '@basaldev/nodeblocks-frontend-domain-matching-app';
import React from 'react';
import {toast, ToastContainer} from 'react-toastify';

import {LoadingScreen} from './components/LoadingScreen';
import {Navbar} from './components/NavBar';
import {errorMessages, successMessages} from './constants';
import {ApplicationPage} from './pages/ApplicationPage';
import {ApplicationsList} from './pages/ApplicationsList';
import {ErrorPage} from './pages/Error';
import {LoginPage} from './pages/Login';
import {MembersList} from './pages/MembersList';
import {OrganizationPage} from './pages/OrganizationPage';
import {OrganizationsList} from './pages/OrganizationsList';
import {ResetPasswordPage} from './pages/ResetPassword';
import {SettingsPage} from './pages/Settings';
import {SignupPage} from './pages/Signup';
import {UserPage} from './pages/UserPage';
import {UsersList} from './pages/UsersList';
import {routes} from './routes';
import type {CustomOrganization} from './types/organization';
import {AuditStatus} from './types/organization';
import {getErrorMessage} from './utils/common';
import cx from './utils/cx';

const serviceEndpoints = {
  user: 'https://user-admin-service-u4q6fb7vaq-an.a.run.app',
  auth: 'https://auth-admin-service-u4q6fb7vaq-an.a.run.app',
  organization: 'https://organization-service-u4q6fb7vaq-an.a.run.app',
  catalog: 'https://catalog-service-u4q6fb7vaq-an.a.run.app',
  chat: 'https://chat-service-u4q6fb7vaq-an.a.run.app',
  order: 'https://order-service-u4q6fb7vaq-an.a.run.app',
};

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
      serviceEndpoints={{
        ...serviceEndpoints,
        //todo: need to combain 3 user services into 1
        additionalServices: {
          //todo: change to vendor service
          user: 'https://user-admin-service-u4q6fb7vaq-an.a.run.app',
        },
      }}
      logoutRedirectUrl="/login"
      notLoggedInRedirect="/login"
      sessionType="local_storage"
      loggedInRedirectUrl={routes.applications}
      pageSize={{
        ordersList: 20,
        organizationApplicationList: 20,
        organizationList: 20,
        productFilteredList: 20,
        topicMessagesList: 20,
        topicsList: 20,
        invitations: 20,
        productsList: 20,
        usersList: 20,
      }}
    >
      {({state, middleware}) => {
        console.log('state', state);
        console.log('middleware', middleware);

        let Page = null;
        switch (state.currentPage) {
          case 'home': {
            if (middleware.isLoggedIn())
              middleware.redirect(routes.applications);
            break;
          }
          case 'login':
            if (middleware.isLoggedIn())
              middleware.redirect(routes.applications);

            Page = (
              <LoginPage
                hasError={state.hasError}
                isLoading={state.isLoading}
                onLogin={middleware.onActionLogin}
                onSuccessLogin={middleware.onSuccessLogin}
                intendedUrl={state.intendedUrl}
              />
            );
            break;
          case 'accept_invitation': {
            const path = window.location.pathname?.split('/');
            const token = path[path.length - 1];
            const invitationId = path[path.length - 2];

            if (!token || !invitationId) {
              toast.error(getErrorMessage(state.errors));
              middleware.redirect(routes.notFound);
              return;
            }

            const onAcceptInvitation = async (
              name: string,
              password: string,
              repeatPassword: string,
            ) => {
              if (!name || !password || !repeatPassword) {
                middleware.updateState('hasError', true);
                middleware.updateState('errors', [
                  ...state.errors,
                  {
                    code: 'all_fields_required',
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
                    code: 'password_not_match',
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
          case 'reset_password_request':
            Page = <ResetPasswordPage />;
            break;
          case 'organization_applications_list': {
            const searchParams = new URLSearchParams(window.location.search);
            const page = searchParams.get('page')
              ? Number(searchParams.get('page'))
              : 1;

            const tab =
              (searchParams.get('tab') as AuditStatus) ||
              AuditStatus.WAITING_FOR_REVIEW;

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

                  totalPages: Math.ceil(
                    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                    //@ts-expect-error
                    state.pagination?.organizations?.total /
                      state.pageSize?.organizationApplicationList,
                  ),
                  onPageChange: (page: number) =>
                    middleware.redirect(
                      `${routes.applications}?page=${page}&tab=${tab}`,
                    ),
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
                toast.success(
                  successMessages.APPROVE_APPLICATION(
                    state.organization?.name || '',
                  ),
                );
              };

              const onReject = async () => {
                await middleware.onUpdateOrganization({
                  orgId: orgId,
                  payload: {
                    auditStatus: AuditStatus.REJECTED,
                  },
                });
                toast.success(
                  successMessages.REJECT_APPLICATION(
                    state.organization?.name || '',
                  ),
                );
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
            const page = searchParams.get('page')
              ? Number(searchParams.get('page'))
              : 1;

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
                    state.pagination?.organizations?.total /
                      state.pageSize?.organizationApplicationList,
                  ),
                  onPageChange: (page: number) =>
                    middleware.redirect(`${routes.organizations}?page=${page}`),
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
              Page = (
                <OrganizationPage
                  organization={state.organization as CustomOrganization}
                />
              );
            }
            break;
          }
          case 'members_list': {
            const searchParams = new URLSearchParams(window.location.search);
            const page = searchParams.get('page')
              ? Number(searchParams.get('page'))
              : 1;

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
                isMenuOpen={state.isMenuOpen}
                onMenuOpen={middleware.onActionToggleMenu}
                members={state.users || []}
                onInvite={onInvite}
                onLock={onLock}
                onUnlock={onUnlock}
                pagination={{
                  currentPage: page,
                  //todo: fix type
                  totalPages: Math.ceil(
                    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                    //@ts-expect-error
                    state.pagination?.users?.total / state.pageSize?.usersList,
                  ),
                  onPageChange: (page: number) =>
                    middleware.redirect(`${routes.members}?page=${page}`),
                }}
              />
            );
            break;
          }
          case 'users_list': {
            const searchParams = new URLSearchParams(window.location.search);
            const page = searchParams.get('page')
              ? Number(searchParams.get('page'))
              : 1;

            Page = (
              <UsersList
                isMenuOpen={state.isMenuOpen}
                onMenuOpen={middleware.onActionToggleMenu}
                members={state.users || []}
                onRedirect={middleware.redirect}
                pagination={{
                  currentPage: page,
                  //todo: fix type
                  totalPages: Math.ceil(
                    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                    //@ts-expect-error
                    state.pagination?.users?.total / state.pageSize?.usersList,
                  ),
                  onPageChange: (page: number) =>
                    middleware.redirect(`${routes.users}?page=${page}`),
                }}
              />
            );
            break;
          }
          case 'user_show': {
            const user = state.user;
            if (!user) {
              Page = <LoadingScreen />;
              return;
            }

            const onLock = async () => {
              const res = await middleware.onLockUser(user.id);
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
              const res = await middleware.onUnlockUser(user.id);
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

            Page = <UserPage user={user} onLock={onLock} onUnlock={onUnlock} />;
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

            const onPasswordChange = async (
              password: string,
              newPassword: string,
              repeatPassword: string,
            ) => {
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
              onLogout={middleware.onActionLogout}
              onSuccessLogout={middleware.onSuccessLogout}
              email={state.loggedInUser?.email}
              name={state.loggedInUser?.name}
              title={title}
            />

            <main
              className={cx(
                'main-container',
                invertNavBarPages.includes(state.currentPage)
                  ? 'white'
                  : 'gray',
              )}
            >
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

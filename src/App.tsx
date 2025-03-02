import {MatchingAppDomain} from '@basaldev/nodeblocks-frontend-domain-matching-app';
import {ApplicationsList} from './pages/ApplicationsList';
import {LoginPage} from './pages/Login';
import {LoadingPage, Typography} from '@basaldev/blocks-frontend-framework';
import {Navbar} from '@nodeblocks/frontend-navbar-block';
import {ErrorPage} from './pages/Error';
import React from 'react';
import {ResetPasswordPage} from './pages/ResetPassword';
import {routes} from './routes';
import {ApplicationPage} from './pages/ApplicationPage';

function App() {
  return (
    <MatchingAppDomain
      applicationType={['admin']}
      serviceEndpoints={{
        auth: 'https://auth-service-u4q6fb7vaq-an.a.run.app',
        catalog: 'https://catalog-service-u4q6fb7vaq-an.a.run.app',
        chat: 'https://chat-service-u4q6fb7vaq-an.a.run.app',
        order: 'https://order-service-u4q6fb7vaq-an.a.run.app',
        organization: 'https://organization-service-u4q6fb7vaq-an.a.run.app',
        user: 'https://user-service-u4q6fb7vaq-an.a.run.app',
      }}
      logoutRedirectUrl="/login"
      notLoggedInRedirect="/login"
      i18nIsDynamicList={true}
      sessionType="local_storage"
    >
      {({state, middleware}) => {
        console.log('state', state);
        console.log('middleware', middleware);

        let Page = null;
        switch (state.currentPage) {
          case 'home': {
            // if (!middleware.isLoggedIn()) middleware.redirect(routes.login);
            middleware.redirect(routes.login);
            // Page = (
            //   <HomeBlock
            //     isLoading={state.isLoading}
            //     categories={state.categories}
            //   />
            // );
            break;
          }
          case 'login':
            Page = (
              <LoginPage
                hasError={state.hasError}
                isLoading={state.isLoading}
                onActionLogin={middleware.onActionLogin}
                onSuccessLogin={middleware.onSuccessLogin}
                intendedUrl={state.intendedUrl}
              />
            );
            break;
          case 'reset_password_request':
            Page = <ResetPasswordPage />;
            break;
          case 'organization_list':
            Page = (
              <ApplicationsList
                isLoading={state.isLoading}
                organizations={state.organizations}
                isMenuOpen={state.isMenuOpen}
                onMenuOpen={middleware.onActionToggleMenu}
                onRedirect={middleware.redirect}
              />
            );
            break;
          case 'organization_application_show_admin':
            Page = <ApplicationPage />;
            break;
          default:
            Page = <ErrorPage />;
            break;
        }

        return (
          <React.Fragment>
            <Navbar>
              <Navbar.Left>
                <Typography
                  className="text-bold-700"
                  color="brand"
                  type="heading"
                  size="3XL"
                >
                  Geekle
                </Typography>
              </Navbar.Left>
            </Navbar>
            {state?.isLoading ? <LoadingPage screenMode="desktop" /> : Page}
          </React.Fragment>
        );
      }}
    </MatchingAppDomain>
  );
}

export default App;

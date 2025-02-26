import './App.css';
import {MatchingAppDomain} from '@basaldev/nodeblocks-frontend-domain-matching-app';
import {HomeBlock} from './pages/Home';
import {LoginBlock} from './pages/Login';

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
      sessionType="cookie"
    >
      {({state, middleware}) => {
        console.log('state', state);
        console.log('middleware', middleware);
        switch (state.currentPage) {
          case 'home':
            return (
              <HomeBlock
                categories={state.homeCategories}
                isLoading={state.isLoading}
              />
            );
          case 'login':
            return (
              <LoginBlock
                hasError={state.hasError}
                isLoading={state.isLoading}
                onActionLogin={middleware.onActionLogin}
                onSuccessLogin={middleware.onSuccessLogin}
                intendedUrl={state.intendedUrl}
              />
            );
        }
      }}
    </MatchingAppDomain>
  );
}

export default App;

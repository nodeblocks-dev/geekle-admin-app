import {useEffect} from 'react';

import {routes} from '../../routes';
import {AppMiddleware, AppState} from '../../types/common';

type EffectsProps = {
  state: AppState;
  middleware: AppMiddleware;
};
export function Effects({state, middleware}: EffectsProps) {
  const errors = state.errors;

  useEffect(() => {
    if (errors.length > 0) {
      //todo: fix type error
      //@ts-expect-error bad response typing
      const notFoundError = errors.find(({error}) => error?.response?.data?.code?.toLowerCase() === 'not_found');
      if (notFoundError) {
        middleware.redirect(routes.errorPage('notFound'));
      }
      const unexpectedError = errors.find(({code}) => code?.toLowerCase() === 'api_error');
      if (unexpectedError) {
        middleware.redirect(routes.errorPage('unexpected'));
      }
    }
  }, [errors, middleware]);

  return <></>;
}

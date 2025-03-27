import {Middleware, State} from '@nodeblocks/matching-app-domain/dist/types';

import {OrganizationCustomFields} from './organization';
import {UserCustomFields} from './user';

export type AppMiddleware = Middleware<unknown, OrganizationCustomFields, unknown, unknown, UserCustomFields>;
export type AppState = State<unknown, OrganizationCustomFields, unknown, unknown, UserCustomFields>;

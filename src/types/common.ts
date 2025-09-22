import { Middleware, State } from "@nodeblocks/matching-app-domain/dist/types";

import { OrganizationCustomFields } from "./organization";
import { UserCustomFields } from "./user";

export type ErrorMessage = {
  code: string;
  message: string;
};

export type Pagination = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};
export type AppMiddleware = Middleware<
  unknown,
  OrganizationCustomFields,
  unknown,
  unknown,
  UserCustomFields
>;
export type AppState = State<unknown, OrganizationCustomFields, unknown, unknown, UserCustomFields>;
export type UpdateState = (key: keyof AppState, value: AppState[typeof key]) => void;
export type Toast = {
  success: (message: string) => void;
  error: (message: string) => void;
};

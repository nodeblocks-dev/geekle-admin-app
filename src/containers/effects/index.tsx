import { useEffect, useRef, useState } from "react";

import { errorMessages, successMessages } from "../../constants";
import { routes } from "../../routes";
import { AppMiddleware, AppState, Toast, UpdateState } from "../../types/common";

type EffectsProps = {
  state: AppState;
  middleware: AppMiddleware;
  updateState: UpdateState;
  toast: Toast;
};

const ignoreErrosPaths = [
  "login",
  "accept_invitation",
  "reset_password_request",
  "reset_password_submit",
  "reset_password_success",
  "user_settings",
];

export function Effects({ state, middleware, updateState, toast }: EffectsProps) {
  const [page, setPage] = useState(state.currentPage);
  const updateStateRef = useRef(updateState);
  const errors = state.errors;

  useEffect(() => {
    const path = window?.location?.pathname || "";
    if (path.includes("settings/verify-change-email-success")) {
      const searchParams = new URLSearchParams(window.location.search);
      const expiredAt = Number(searchParams.get("expiredAt") || 0);
      if (expiredAt > new Date().getTime()) {
        toast.success(successMessages.VERIFY_EMAIL_SUCCESS);
      } else {
        toast.error(errorMessages.LINK_EXPIRED);
      }
    }
  }, [toast]);

  useEffect(() => {
    if (errors?.length && state.currentPage !== page) {
      updateStateRef.current("errors", []);
    }
    if (!errors?.length && state.currentPage !== page) {
      setPage(state.currentPage);
    }
  }, [state.currentPage, errors, page]);

  useEffect(() => {
    if (errors.length > 0 && !ignoreErrosPaths.includes(page)) {
      //todo: fix type error
      //@ts-expect-error bad response typing
      const notFoundError = errors.find(
        ({ error }) => error?.response?.data?.code?.toLowerCase() === "not_found"
      );
      if (notFoundError) {
        middleware.redirect(routes.errorPage("notFound"));
        return;
      }
      const unexpectedError = errors.find(({ code }) => code?.toLowerCase() === "api_error");
      if (unexpectedError) {
        middleware.redirect(routes.errorPage("unexpected"));
        return;
      }
      updateStateRef.current("errors", []);
    }
  }, [errors, middleware, page]);

  return <></>;
}

import { routes } from "../../routes";
import { AppMiddleware } from "../../types/common";
import { ResultRedirect } from "../types";

export const useHomePage = (middleware: AppMiddleware): ResultRedirect => {
  const redirectUrl = middleware.isLoggedIn() ? routes.applications : routes.login;
  return {
    type: "redirect",
    url: redirectUrl,
  };
};

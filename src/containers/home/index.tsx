import { AppMiddleware } from "../../types/common";
import { useHomePage } from "./hook";

export type HomePageProps = {
  middleware: AppMiddleware;
};

export const HomePage = ({ middleware }: HomePageProps) => {
  const homePage = useHomePage(middleware);
  middleware.redirect(homePage.url);
  return null;
};

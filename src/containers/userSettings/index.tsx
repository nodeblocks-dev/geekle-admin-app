import { SettingsPage } from "../../components/Settings";
import { AppMiddleware, AppState } from "../../types/common";
import { useUserSettingsPage } from "./hook";

export type UserSettingsPageProps = {
  state: AppState;
  middleware: AppMiddleware;
  toast: {
    success: (message: string) => void;
    error: (message: string) => void;
  };
};

export const UserSettingsPage = ({ state, middleware, toast }: UserSettingsPageProps) => {
  const { data } = useUserSettingsPage(state, middleware, toast);

  return <SettingsPage {...data} />;
};

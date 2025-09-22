import { UserPage } from "../../components/UserPage";
import { AppMiddleware, AppState } from "../../types/common";
import { LoadingScreen } from "../../ui-kit/LoadingScreen";
import { useUserShowPage } from "./hook";

export type UserShowPageProps = {
  state: AppState;
  middleware: AppMiddleware;
  updateState: (key: keyof AppState, value: AppState[typeof key]) => void;
  toast: {
    success: (message: string) => void;
    error: (message: string) => void;
  };
};

export const UserShowPage = ({ state, middleware, updateState, toast }: UserShowPageProps) => {
  const {
    data: { user, attributes, categories, onLock, onUnlock },
  } = useUserShowPage(state, middleware, updateState, toast);
  if (!user) {
    return <LoadingScreen />;
  }

  return (
    <UserPage
      user={user}
      attributes={attributes}
      categories={categories}
      onLock={onLock}
      onUnlock={onUnlock}
    />
  );
};

import { SigninPage } from "../../components/Signin";
import { AppMiddleware, AppState, Toast } from "../../types/common";
import { useLoginPage } from "./hook";

export type LoginPageProps = {
  state: AppState;
  middleware: AppMiddleware;
  toast: Toast;
};

export const LoginPage = ({ state, middleware, toast }: LoginPageProps) => {
  const loginPage = useLoginPage(state, middleware, toast);

  const { isLoading, onLogin, data, errors, isSubmitDisabled, onInputChange, onInputBlur } =
    loginPage.data;
  return (
    <SigninPage
      isLoading={isLoading}
      onLogin={onLogin}
      data={data}
      errors={errors}
      isSubmitDisabled={isSubmitDisabled}
      onInputChange={onInputChange}
      onInputBlur={onInputBlur}
    />
  );
};

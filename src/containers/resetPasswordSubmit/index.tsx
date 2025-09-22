import { ResetPasswordSubmitPage as ResetPasswordSubmitBasePage } from "../../components/ResetPasswordSubmit";
import { AppMiddleware, AppState, Toast } from "../../types/common";
import { useResetPasswordSubmitPage } from "./hook";

export type ResetPasswordSubmitPageProps = {
  state: AppState;
  middleware: AppMiddleware;
  toast: Toast;
};

export const ResetPasswordSubmitPage = ({
  state,
  middleware,
  toast,
}: ResetPasswordSubmitPageProps) => {
  const {
    data: { onSubmitResetPassword, data, errors, isSubmitDisabled, onInputChange },
  } = useResetPasswordSubmitPage(state, middleware, toast);
  return (
    <ResetPasswordSubmitBasePage
      onSubmitResetPassword={onSubmitResetPassword}
      data={data}
      errors={errors}
      isSubmitDisabled={isSubmitDisabled}
      onInputChange={onInputChange}
    />
  );
};

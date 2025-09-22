import { ResetPasswordPage } from "../../components/ResetPassword";
import { AppMiddleware, Toast } from "../../types/common";
import { useResetPasswordRequestPage } from "./hook";

export type ResetPasswordRequestPageProps = {
  middleware: AppMiddleware;
  toast: Toast;
};

export const ResetPasswordRequestPage = ({ middleware, toast }: ResetPasswordRequestPageProps) => {
  const {
    data: { onResetPassword, data, errors, onInputChange, isSubmitDisabled, onInputBlur },
  } = useResetPasswordRequestPage(middleware, toast);
  return (
    <ResetPasswordPage
      onResetPassword={onResetPassword}
      data={data}
      errors={errors}
      onInputChange={onInputChange}
      isSubmitDisabled={isSubmitDisabled}
      onInputBlur={onInputBlur}
    />
  );
};

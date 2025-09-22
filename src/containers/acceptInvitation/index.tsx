import { SignupPage } from "../../components/Signup";
import { AppMiddleware, Toast } from "../../types/common";
import { useAcceptInvitationPage } from "./hook";

export type AcceptInvitationPageProps = {
  middleware: AppMiddleware;
  toast: Toast;
};

export const AcceptInvitationPage = ({ middleware, toast }: AcceptInvitationPageProps) => {
  const acceptInvitationPage = useAcceptInvitationPage(middleware, toast);

  if (acceptInvitationPage.type === "render") {
    const {
      email,
      onAcceptInvitation,
      errors,
      showPassword,
      showRepeatPassword,
      onShowPasswordClick,
      onShowRepeatPasswordClick,
      isSubmitDisabled,
      onInputChange,
      data,
    } = acceptInvitationPage.data;
    return (
      <SignupPage
        email={email}
        onAcceptInvitation={onAcceptInvitation}
        errors={errors}
        showPassword={showPassword}
        showRepeatPassword={showRepeatPassword}
        onShowPasswordClick={onShowPasswordClick}
        onShowRepeatPasswordClick={onShowRepeatPasswordClick}
        isSubmitDisabled={isSubmitDisabled}
        onInputChange={onInputChange}
        data={data}
      />
    );
  }

  middleware.redirect(acceptInvitationPage.url);
  return null;
};

import { useState } from "react";

import { errorMessages, successMessages, validationErrors } from "../../constants";
import { routes } from "../../routes";
import { AppMiddleware, Toast } from "../../types/common";
import { validateName, validatePassword } from "../../utils/validation";
import { PageResult } from "../types";
import { AcceptInvitationResultData, SignupFormData } from "./types";

export const useAcceptInvitationPage = (
  middleware: AppMiddleware,
  toast: Toast
): PageResult<AcceptInvitationResultData> => {
  const path = window.location.pathname?.split("/");
  const token = path[path.length - 1];
  const invitationId = path[path.length - 2];

  const searchParams = new URLSearchParams(window.location.search);
  const email = (searchParams.get("email") || "").replace(" ", "+");

  const [showPassword, setShowPassword] = useState(false);
  const [showRepeatPassword, setShowRepeatPassword] = useState(false);

  const [data, setData] = useState<SignupFormData>({
    name: "",
    password: "",
    repeatPassword: "",
  });

  const [errors, setErrors] = useState<SignupFormData>({
    name: "",
    password: "",
    repeatPassword: "",
  });

  function validateInput(value: string, name?: string) {
    let errorMessage = "";

    if (name === "name") {
      const validationResult = validateName(value);
      if (!validationResult.isValid) {
        errorMessage = validationResult.errorMessage || validationErrors.NAME_INVALID;
      }
    }

    if (name === "password") {
      const validationResult = validatePassword(value);
      if (!validationResult.isValid) {
        errorMessage = validationResult.errorMessage || validationErrors.PASSWORD_INVALID;
      }
    }

    if (name === "repeatPassword") {
      const validationResult = validatePassword(data.password, value);
      if (!validationResult.isValid) {
        errorMessage = validationResult.errorMessage || validationErrors.PASSWORD_INVALID;
      }
    }

    return errorMessage;
  }

  function onInputChange(value: string, name?: string) {
    if (name) setData({ ...data, [name]: value });

    const errorMessage = validateInput(value, name);
    if (name) setErrors({ ...errors, [name]: errorMessage });
  }

  function onShowPasswordClick() {
    setShowPassword(!showPassword);
  }

  function onShowRepeatPasswordClick() {
    setShowRepeatPassword(!showRepeatPassword);
  }

  const isSubmitDisabled =
    Object.values(data).some((value) => value === "") ||
    Object.values(errors).some((value) => value !== "");

  const onAcceptInvitation = async (name: string, password: string, repeatPassword: string) => {
    if (!name || !password || !repeatPassword) {
      toast.error(validationErrors.ALL_FIELDS_REQUIRED);
      return;
    }

    const nameValidationResult = validateName(name);
    if (!nameValidationResult.isValid) {
      toast.error(nameValidationResult.errorMessage || validationErrors.NAME_INVALID);
      return;
    }

    const passwordValidationResult = validatePassword(password, repeatPassword);
    if (!passwordValidationResult.isValid) {
      toast.error(passwordValidationResult.errorMessage || validationErrors.PASSWORD_INVALID);
      return;
    }

    const res = await middleware.onAcceptInvitation({
      invitationId,
      name,
      password,
      token,
      typeId: "100",
    });
    if (res.ok) {
      await middleware.onActionLogin({
        email: email,
        password: password,
      });
      middleware.onSuccessLogin(routes.applications);
      toast.success(successMessages.ACCOUNT_CREATED);
    } else {
      toast.error(errorMessages.ERROR_ACCEPTING_INVITATION);
    }
  };

  return {
    type: "render",
    data: {
      onAcceptInvitation,
      email,
      showPassword,
      showRepeatPassword,
      onShowPasswordClick,
      onShowRepeatPasswordClick,
      isSubmitDisabled,
      onInputChange,
      data,
      errors,
    },
  };
};

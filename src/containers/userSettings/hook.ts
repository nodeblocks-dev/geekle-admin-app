import { useState } from "react";

import { errorMessages, successMessages, validationErrors } from "../../constants";
import { AppMiddleware, AppState } from "../../types/common";
import { CustomUser } from "../../types/user";
import {
  validateEmail,
  validateLoginPassword,
  validateName,
  validatePassword,
  validatePhoneNumber,
} from "../../utils/validation";
import { ResultRender } from "../types";
import { ModalType, UserSettingField, UserSettingFields, UserSettingsData } from "./types";

const validatorMap = {
  name: validateName,
  email: validateEmail,
  phone: validatePhoneNumber,
  password: validateLoginPassword,
  newPassword: validatePassword,
};

export const useUserSettingsPage = (
  state: AppState,
  middleware: AppMiddleware,
  toast: {
    success: (message: string) => void;
    error: (message: string) => void;
  }
): ResultRender<UserSettingsData> => {
  const [isModalOpen, setIsModalOpen] = useState<ModalType | undefined>(undefined);
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showRepeatPassword, setShowRepeatPassword] = useState(false);
  const [modalValue, setModalValue] = useState("");
  const user = state.loggedInUser;

  const [data, setData] = useState<UserSettingFields>({
    name: user?.name ?? "",
    email: user?.email ?? "",
    phone: user?.phoneNumber ?? "",
    password: "",
    newPassword: "",
    repeatPassword: "",
  });
  const [errors, setErrors] = useState<Record<UserSettingField, string>>({
    name: "",
    email: "",
    phone: "",
    password: "",
    newPassword: "",
    repeatPassword: "",
  });

  if (!user) {
    return {
      type: "render",
      data: {
        data,
        errors,
        user: undefined as unknown as CustomUser,
        onPasswordChange: async () => {},
        isModalOpen: undefined,
        showPassword: false,
        setShowPassword: () => {},
        showNewPassword: false,
        setShowNewPassword: () => {},
        showRepeatPassword: false,
        setShowRepeatPassword: () => {},
        modalValue: "",
        onSubmitCommonField: () => {},
        handleCloseModal: () => {},
        handleOpenModal: () => {},
        onInputChange: () => () => {},
      },
    };
  }

  const onSubmitCommonField = (value: string) => {
    if (isModalOpen === "name") {
      onNameChange(value);
    } else if (isModalOpen === "email") {
      onEmailChange(value);
    } else if (isModalOpen === "phone") {
      onPhoneChange(value);
    }
  };

  const handleOpenModal = (modalType: ModalType) => {
    if (modalType === "phone") setModalValue(user.phoneNumber ?? "");
    if (modalType === "email") setModalValue(user.email ?? "");
    if (modalType === "name") setModalValue(user.name ?? "");
    setIsModalOpen(modalType);
  };

  const handleCloseModal = () => {
    setShowPassword(false);
    setShowNewPassword(false);
    setShowRepeatPassword(false);
    setIsModalOpen(undefined);
  };

  const onNameChange = async (name: string) => {
    const res = await middleware.onUpdateUser({
      name: name,
    });
    if (res.ok) {
      toast.success(successMessages.NAME_CHANGED);
      handleCloseModal();
    } else {
      toast.error(errorMessages.ERROR_NAME_CHANGE);
    }
  };

  const onEmailChange = async (email: string) => {
    const res = await middleware.onChangeEmail(email);
    if (res.ok) {
      toast.success(successMessages.EMAIL_CHANGED);
      handleCloseModal();
    } else {
      toast.error(errorMessages.ERROR_EMAIL_CHANGE);
    }
  };

  const onPhoneChange = async (phone: string) => {
    const phoneValidationResult = validatePhoneNumber(phone);
    if (!phoneValidationResult.isValid) {
      toast.error(phoneValidationResult.errorMessage || validationErrors.PHONE_NUMBER_INVALID);
      return;
    }

    const res = await middleware.onUpdateUser({
      phoneNumber: phone,
    });
    if (res.ok) {
      toast.success(successMessages.PHONE_CHANGED);
      handleCloseModal();
    } else {
      toast.error(errorMessages.ERROR_PHONE_CHANGE);
    }
  };

  const onPasswordChange = async (
    password: string,
    newPassword: string,
    repeatPassword: string
  ) => {
    const passwordValidationResult = validatePassword(newPassword, repeatPassword);
    if (!passwordValidationResult.isValid) {
      toast.error(passwordValidationResult.errorMessage || validationErrors.PASSWORD_INVALID);
      return;
    }

    const res = await middleware.onChangePassword({
      newPassword,
      password,
      id: user.id,
    });

    if (res.ok) {
      toast.success(successMessages.PASSWORD_CHANGED);
      handleCloseModal();
    } else {
      toast.error(errorMessages.ERROR_PASSWORD_CHANGE);
    }
  };

  const onInputChange = (name: UserSettingField) => (value: string) => {
    setData((prev) => ({ ...prev, [name]: value }));

    if (name === "repeatPassword") {
      const validationResult = validatePassword(data.newPassword, value);
      if (!validationResult.isValid) {
        setErrors((prev) => ({
          ...prev,
          [name]: validationResult.errorMessage || validationErrors.PASSWORD_INVALID,
        }));
        return;
      }
      setErrors((prev) => ({ ...prev, [name]: "" }));
      return;
    }

    const validationResult = validatorMap[name](value);
    if (!validationResult.isValid) {
      setErrors((prev) => ({
        ...prev,
        [name]: validationResult.errorMessage || validationErrors.PASSWORD_INVALID,
      }));
      return;
    }
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  return {
    type: "render",
    data: {
      user,
      onPasswordChange,
      isModalOpen,
      showPassword,
      setShowPassword,
      showNewPassword,
      setShowNewPassword,
      showRepeatPassword,
      setShowRepeatPassword,
      modalValue,
      onSubmitCommonField,
      handleCloseModal,
      handleOpenModal,
      onInputChange,
      errors,
      data,
    },
  };
};

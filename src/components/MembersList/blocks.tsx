import {
  Button,
  InputText,
  Menu,
  MenuContainer,
  MenuItem,
  Modal,
  Typography,
} from "@basaldev/blocks-frontend-framework";
import { type api } from "@basaldev/blocks-frontend-sdk";
import React, { useEffect, useState } from "react";

import { validationErrors } from "../../constants";
import { validateEmailOnBlur, validateEmailOnChange } from "../../utils/validation";

export type HeaderSectionProps = {
  onInvite: (email: string) => void;
};

export const HeaderSection = ({ onInvite }: HeaderSectionProps) => {
  return (
    <div className="members-list-header-wrapper">
      <Typography size="3XL" weight="bold">
        メンバー
      </Typography>
      <InviteMemberButton onInvite={onInvite} />
    </div>
  );
};

export type InviteMemberButtonProps = {
  onInvite: (email: string) => void;
};

export const InviteMemberButton = ({ onInvite }: InviteMemberButtonProps) => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);

  const onToggleModal = () => {
    setIsModalOpen((prev) => !prev);
  };

  const handleChange = (value: string) => {
    setEmail(value);

    setError("");
    const validationResult = validateEmailOnChange(value);
    if (!validationResult.isValid) {
      setError(validationResult.errorMessage || validationErrors.EMAIL_INVALID);
    }
  };

  const onSubmit = () => {
    onInvite(email);
  };

  const validateInputOnBlur = (value: string, name: string) => {
    let errorMessage = "";

    if (name === "email") {
      const validationResult = validateEmailOnBlur(value);
      if (!validationResult.isValid) {
        errorMessage = validationResult.errorMessage || "";
      }
    }

    return errorMessage;
  };

  const isSubmitDisabled = error !== "" || email === "";

  const onInputBlur = ({
    target: { name, value },
  }: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const errorMessage = validateInputOnBlur(value, name);
    setError(errorMessage);
  };

  return (
    <React.Fragment>
      <Button fill="fill" size="S" onClick={onToggleModal}>
        <span className="material-symbols-outlined">group</span>
        メンバーを招待
      </Button>
      <Modal
        displayModal={isModalOpen}
        title={"メンバーを招待"}
        contentFill="fill0"
        headerAlign="left"
        contentAlign="left"
        actionItemsAlign="right"
        actionItems={[
          {
            actionItemType: "modalButtonPair",
            layout: "horizontal",
            actionItemsLayout: "largeAlignRight",
            button2: {
              label: "閉じる",
              onClick: onToggleModal,
              variant: "outline",
              size: "M",
              textWeight: "normal",
            },
            button1: {
              label: "招待",
              onClick: onSubmit,
              variant: "solid",
              colorType: "primary",
              size: "M",
              textWeight: "normal",
              isDisabled: isSubmitDisabled,
            },
          },
        ]}
        size="L"
        content={
          <form onSubmit={onSubmit}>
            <InputText
              label="メールアドレスで招待"
              placeholder="メールアドレスを入力"
              onChange={handleChange}
              errorText={error}
              value={email}
              onBlur={onInputBlur}
              name="email"
            />
          </form>
        }
      />
    </React.Fragment>
  );
};

export type MemberActionMenuProps = {
  row: { original: api.UserResponse };
  onLock: (id: string, name: string) => void;
  onUnlock: (id: string, name: string) => void;
};

export const MemberActionMenu = ({ row, onLock, onUnlock }: MemberActionMenuProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState<ModalType>(undefined);

  const handleActionMenuOpen = () => {
    setIsMenuOpen(true);
  };

  const handleActionMenuClose = () => {
    setIsMenuOpen(false);
  };

  const handleModalOpen = (modalType: ModalType) => {
    setIsModalOpen(modalType);
  };

  const handleModalClose = () => {
    setIsModalOpen(undefined);
  };

  const handleLock = () => {
    onLock(row.original.id, row.original.name);
  };

  const handleUnlock = () => {
    onUnlock(row.original.id, row.original.name);
  };

  useEffect(() => {
    //todo: we need to fix menu component to close when clicking outside of the avatar and menu
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (
        isMenuOpen &&
        !target.closest(`.member-id-${row.original.id}`) &&
        !target.closest(`.popover-member-id-${row.original.id}`)
      ) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMenuOpen, row.original.id]);

  return (
    <React.Fragment>
      <span
        className={`material-symbols-outlined members-list-nav-menu-dots member-id-${row.original.id}`}
        onClick={handleActionMenuOpen}
      >
        more_vert
      </span>
      <MemberActionModal
        open={isModalOpen}
        onClose={handleModalClose}
        name={row.original.name}
        onLock={handleLock}
        onUnlock={handleUnlock}
      />
      <MenuContainer>
        <Menu
          isMenuOpen={isMenuOpen}
          items={[
            <MenuItem
              key="action-menu"
              onClick={() => {
                if (row?.original?.isLocked) {
                  handleModalOpen("unlock");
                } else {
                  handleModalOpen("lock");
                }
                handleActionMenuClose();
              }}
              onNavigate={() => {}}
              text={row?.original?.isLocked ? "利用再開" : "利用停止"}
              icon={row?.original?.isLocked ? "restart_alt" : "block"}
            />,
          ]}
          onMenuOpenUpdate={function Ua() {}}
          onNavigate={function Ua() {}}
          size="wide"
          anchorToClassName={`member-id-${row.original.id}`}
        />
      </MenuContainer>
    </React.Fragment>
  );
};

type ModalType = "lock" | "unlock" | undefined;

export type MemberActionModalProps = {
  open: ModalType;
  onClose: () => void;
  name: string;
  onLock: () => void;
  onUnlock: () => void;
};

export const MemberActionModal = ({
  open,
  onClose,
  name,
  onLock,
  onUnlock,
}: MemberActionModalProps) => {
  return (
    <Modal
      displayModal={open !== undefined}
      title={open === "lock" ? `${name}の利用を停止しますか？` : `${name}の利用を再開しますか？`}
      contentFill="fill0"
      headerAlign="center"
      contentAlign="center"
      actionItems={[
        {
          actionItemType: "modalButtonPair",
          layout: "horizontal",
          button2: {
            label: "キャンセル",
            onClick: onClose,
            variant: "outline",
            size: "M",
            textWeight: "normal",
          },
          button1: {
            label: open === "lock" ? "利用停止" : "利用再開",
            onClick: open === "lock" ? onLock : onUnlock,
            variant: "solid",
            colorType: open === "lock" ? "danger" : "primary",
            size: "M",
            textWeight: "normal",
          },
        },
      ]}
      size="M"
    />
  );
};

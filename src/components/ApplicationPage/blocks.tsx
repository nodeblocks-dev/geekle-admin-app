import { Button, Icon, Modal, Typography } from "@basaldev/blocks-frontend-framework";
import { useState } from "react";

import cx from "../../utils/cx";

export type HeaderBlockProps = {
  companyName: string;
  companyStatus: string;
  color: "blue" | "gray";
};

export const HeaderBlock = ({ companyName, companyStatus, color }: HeaderBlockProps) => {
  return (
    <div className={"application-header-wrapper"}>
      <Typography weight="bold" size="2XL" type="heading">
        {companyName}
      </Typography>
      <div>
        <div>
          <Typography weight="bold" size="S">
            ステータス
          </Typography>
        </div>
        <div className={cx("application-status-block", color)}>
          <Typography size="S">{companyStatus}</Typography>
        </div>
      </div>
    </div>
  );
};

type ModalType = "approval" | "reject" | undefined;

export type ApplicationPageFooterProps = {
  companyName: string;
  onApprove: () => void;
  onReject: () => void;
};

export const ApplicationPageFooter = ({
  companyName,
  onApprove,
  onReject,
}: ApplicationPageFooterProps) => {
  const [isModalOpen, setIsModalOpen] = useState<ModalType>(undefined);
  return (
    <div className="application-page-footer">
      <ApplicationStatusModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(undefined)}
        companyName={companyName}
        onApprove={onApprove}
        onReject={onReject}
      />
      <Button width="XL" onClick={() => setIsModalOpen("reject")}>
        却下
      </Button>
      <Button width="XL" fill="fill" onClick={() => setIsModalOpen("approval")}>
        承認
      </Button>
    </div>
  );
};

export type ApplicationStatusModalProps = {
  open: ModalType;
  onClose: () => void;
  companyName: string;
  onApprove: () => void;
  onReject: () => void;
};

export const ApplicationStatusModal = ({
  open,
  onClose,
  companyName,
  onApprove,
  onReject,
}: ApplicationStatusModalProps) => {
  const handleApprove = () => {
    onApprove();
    onClose();
  };

  const handleReject = () => {
    onReject();
    onClose();
  };
  return (
    <Modal
      displayModal={open !== undefined}
      contentFill="fill0"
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
            label: open === "approval" ? "承認を確定" : "却下を確定",
            onClick: open === "approval" ? handleApprove : handleReject,
            variant: "solid",
            colorType: open === "approval" ? "primary" : "danger",
            size: "M",
            textWeight: "normal",
          },
        },
      ]}
      size="M"
      contentTitle={
        <div className="_modal--header_">
          <Icon
            className="_modal--title--icon_"
            icon={open === "approval" ? "check_circle" : "cancel"}
            color="primary"
            iconSize="extra-large"
          />
          <Typography size="3XL" type="heading">
            {open === "approval"
              ? `${companyName}の\n利用承認を確定しますか？`
              : `${companyName}の\n却下を確定しますか？`}
          </Typography>
        </div>
      }
      content={
        <div>
          <Typography>
            {open === "approval"
              ? "承認を確定すると、申請者に\nアカウント作成の案内メールが送信されます。"
              : "却下を確定すると、申請者にメールが送信されます。"}
          </Typography>
        </div>
      }
    />
  );
};

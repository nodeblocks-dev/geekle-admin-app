import "./styles.css";

import { ViewOrganization } from "@nodeblocks/frontend-view-organization-block";
import React from "react";

import { statuses } from "../../constants";
import { AuditStatus, CustomOrganization } from "../../types/organization";
import { formatCapitalRange } from "../../utils/organizationFormatter";
import { ApplicationPageFooter, HeaderBlock } from "./blocks";

export type ApplicationPageProps = {
  organization: CustomOrganization;
  onApprove: () => void;
  onReject: () => void;
};

export function ApplicationPage({ organization, onApprove, onReject }: ApplicationPageProps) {
  const clientInfo = [
    {
      key: "担当者氏名",
      value: organization.customFields?.application_user_info.contact_name || "",
    },
    {
      key: "担当者メールアドレス",
      value: organization.customFields?.application_user_info.contact_email_address || "",
    },
    {
      key: "担当者電話番号",
      value: organization.customFields?.application_user_info.contact_phone_number || "",
    },
  ];

  const companyInfo = [
    {
      key: "会社名",
      value: organization.name || "-",
    },
    {
      key: "本社所在地",
      value: organization.addressLine1 || "-",
    },
    {
      key: "担当者氏名",
      value: organization.customFields?.application_user_info.contact_name || "-",
    },
    {
      key: "資本金",
      value: `${formatCapitalRange(organization.customFields?.capital_range) || "-"}`,
    },
    {
      key: "従業員数",
      value: `${organization.size || "-"}`,
    },
    {
      key: "業種",
      value: organization.customFields?.industry || "-",
    },
    {
      key: "ホームページ",
      value: organization.url || "-",
    },
    {
      key: "募集予定のポジション概要",
      value: organization.customFields?.upcoming_hiring_positions || "-",
    },
  ];

  return (
    <React.Fragment>
      <div className="application-page-container">
        <HeaderBlock
          companyName={organization?.name || ""}
          companyStatus={statuses[organization.auditStatus as keyof typeof statuses] || ""}
          color={organization.auditStatus === "approved" ? "blue" : "gray"}
        />
        <ViewOrganization
          gap="6XS"
          blockOrder={["corporateInformation", "aboutCompany"]}
          defaultTagIcon={"hide_source"}
        >
          {({ defaultBlocks, blockOrder }) => {
            //todo: fix type
            // eslint-disable-next-line @typescript-eslint/ban-ts-comment
            //@ts-ignore
            const defaultInfoBlock = defaultBlocks.corporateInformation;
            const corporateInformation = defaultInfoBlock
              ? {
                  ...defaultInfoBlock,
                  props: {
                    ...defaultInfoBlock.props,
                    icon: "",
                    data: clientInfo,
                    label: "担当者情報",
                  },
                }
              : {};

            const aboutCompany = defaultInfoBlock
              ? {
                  ...defaultInfoBlock,
                  props: {
                    ...defaultInfoBlock.props,
                    icon: "",
                    data: companyInfo,
                    label: "会社情報",
                  },
                }
              : {};

            return {
              blocks: {
                ...defaultBlocks,
                corporateInformation: corporateInformation,
                aboutCompany: aboutCompany,
              },
              blockOrder: blockOrder,
            };
          }}
        </ViewOrganization>
      </div>
      {organization.auditStatus === AuditStatus.WAITING_FOR_REVIEW && (
        <ApplicationPageFooter
          companyName={organization.name || "-"}
          onApprove={onApprove}
          onReject={onReject}
        />
      )}
    </React.Fragment>
  );
}

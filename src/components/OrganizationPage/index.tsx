import "./styles.css";

import { ViewOrganization } from "@nodeblocks/frontend-view-organization-block";
import React from "react";

import { NoIconUrl, NoImageUrl, statuses } from "../../constants";
import { organizationDemandUrl } from "../../routes";
import { CustomOrganization } from "../../types/organization";
import { formatDateWithKangi } from "../../utils/dateFormatter";
import { formatCapitalRange } from "../../utils/organizationFormatter";
import { HeaderBlock, ImageBlock, LogoBlock } from "./blocks";

export type OrganizationPageProps = {
  organization: CustomOrganization;
};

export function OrganizationPage({ organization }: OrganizationPageProps) {
  const Info = [
    {
      key: "イメージ画像",
      value: organization.pictureUrl || "-",
    },
    {
      key: "ロゴ",
      value: organization.logoImageUri || "-",
    },
    {
      key: "会社名",
      value: organization.name || "-",
    },
    {
      key: "本社所在地",
      value: `${organization.addressLine3 || ""} ${organization.addressLine2 || ""} ${organization.addressLine1 || ""}`,
    },
    {
      key: "代表番号",
      value: organization.customFields?.application_user_info.contact_phone_number || "-",
    },
    {
      key: "資本金",
      value: formatCapitalRange(organization.customFields?.capital_range) || "-",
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
      key: "会社概要",
      value: organization.customFields?.organization_summary || "-",
    },
    {
      key: "事業内容",
      value: organization.description || "-",
    },
    {
      key: "設立",
      value: formatDateWithKangi(organization.customFields?.establishment_date) || "-",
    },
    {
      key: "代表者",
      value: organization.customFields?.representative_person_name || "-",
    },
  ];

  const onViewOrganization = () => {
    if (!organization.id) return;
    window.open(organizationDemandUrl(organization.id), "_blank");
  };

  return (
    <React.Fragment>
      <div className="organization-page-container">
        <HeaderBlock
          companyName={organization?.name || ""}
          companyStatus={statuses[organization.auditStatus as keyof typeof statuses] || ""}
          color={organization.auditStatus === "approved" ? "blue" : "gray"}
          applicationDate={organization.createdAt || ""}
          approvalDate={organization.customFields?.application_approval_date || ""}
          onViewOrganization={onViewOrganization}
        />
        <ViewOrganization
          gap="6XS"
          blockOrder={["companyBanner", "companyLogo", "corporateInformation"]}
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
                    data: Info,
                    label: "",
                  },
                }
              : {};

            return {
              blocks: {
                ...defaultBlocks,
                corporateInformation: corporateInformation,
                companyBanner: <ImageBlock imageUrl={organization.logoImageUri || NoImageUrl} />,
                companyLogo: <LogoBlock logoUrl={organization.iconImageUri || NoIconUrl} />,
              },
              blockOrder: blockOrder,
            };
          }}
        </ViewOrganization>
      </div>
    </React.Fragment>
  );
}

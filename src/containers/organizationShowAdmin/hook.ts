import { AppState } from "../../types/common";
import { ResultRender } from "../types";
import { OrganizationShowAdminResultData } from "./types";

export const useOrganizationShowAdminPage = (
  state: AppState
): ResultRender<OrganizationShowAdminResultData> => {
  return {
    type: "render",
    data: {
      organization: state.organization,
    },
  };
};

import { CategoryResponse } from "@basaldev/blocks-frontend-sdk/dist/src/api/catalog.types";
import { Attribute } from "@nodeblocks/matching-app-domain/dist/types/catalog";

import { CustomUser } from "../../types/user";

export type UserShowResultData = {
  attributes: Attribute[];
  categories: CategoryResponse[];
  onLock: () => Promise<void>;
  onUnlock: () => Promise<void>;
  user?: CustomUser;
};

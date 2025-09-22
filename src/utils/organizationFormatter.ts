import { CapitalRange } from "../types/organization";

export const formatCapitalRange = (value?: CapitalRange): string => {
  if (!value) return "-";
  switch (value) {
    case "lt1000000":
      return "100万円未満";
    case "1000000-9990000":
      return "100万円 - 999万円";
    case "10000000-99990000":
      return "1000万円 - 9999万円";
    case "gt100000000":
      return "1億円以上";
    default:
      return value;
  }
};

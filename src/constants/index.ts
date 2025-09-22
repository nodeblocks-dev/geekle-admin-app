import NoIcon from "../assets/no_icon.png";
import NoImage from "../assets/no_image.svg";
import { AuditStatus } from "../types/organization";

export const NoImageUrl = NoImage;
export const NoIconUrl = NoIcon;

export const links = {
  stripe: "https://dashboard.stripe.com/login",
};

export const statuses: Record<AuditStatus, string> = {
  [AuditStatus.WAITING_FOR_REVIEW]: "審査中",
  [AuditStatus.APPROVED]: "承認済",
  [AuditStatus.REJECTED]: "却下",
  //no in use
  [AuditStatus.IN_REVIEW]: "審査中",
  [AuditStatus.CHANGE_REQUESTED]: "変更依頼中",
  [AuditStatus.WAITING_FOR_CHANGE_REVIEW]: "変更依頼中",
};

export const errorMessages = {
  COMMON_ERROR: "エラーが発生しました",
  ERROR_CREATING_INVITATION: "メールアドレスはすでに存在します",
  ERROR_ACCEPTING_INVITATION: "アカウント作成に失敗しました",
  INVITATION_NOT_FOUND: "招待が見つかりません",
  FAILED_LOGIN: "ログインに失敗しました",
  ERROR_PASSWORD_CHANGE: "現在のパスワードが正しくありません。",
  ERROR_PHONE_CHANGE: "電話番号の変更に失敗しました",
  ERROR_EMAIL_CHANGE: "メールアドレスの変更に失敗しました",
  ERROR_NAME_CHANGE: "氏名の変更に失敗しました",
  PASSWORD_REQUIRED: "パスワードを入力してください",
  LOGIN_ERROR: "ログイン情報が正しくありません",
  ALREADY_EXISTS: "メールアドレスはすでに存在します",
  NO_SINGLE_EMAIL_ADDRESS: "メールアドレスが存在しません",
  PASSWORD_RESET_INVALID: "パスワードの再設定に失敗しました",
  LINK_EXPIRED: "リンクが期限切れです。",
};

export const successMessages = {
  ACCOUNT_CREATED: "アカウント作成が完了しました",
  INVITATION_SENT: "招待メールの送信が完了しました",
  REJECT_APPLICATION: (organizationName: string) => `${organizationName}の申請を却下しました`,
  APPROVE_APPLICATION: (organizationName: string) => `${organizationName}を申請を承認しました`,
  USER_UNLOCKED: (name: string) => `${name}の利用を再開しました。`,
  USER_LOCKED: (name: string) => `${name}の利用を停止しました。`,
  NAME_CHANGED: "氏名の変更が完了しました。",
  EMAIL_CHANGED: "変更後のメールアドレスに確認メールを送信しました。",
  PHONE_CHANGED: "電話番号の変更が完了しました。",
  PASSWORD_CHANGED: "パスワードの変更が完了しました。",
  PASSWORD_RESET_REQUESTED: "再設定用のURLを記載したメールを送信しました",
  VERIFY_EMAIL_SUCCESS: "メールアドレスの変更が完了しました。",
  LOGOUT_SUCCESS: "ログアウトしました",
};

export const validationErrors = {
  ALL_FIELDS_REQUIRED: "すべての欄にご記入ください",
  PASSWORD_TOO_SHORT: (limit: number) => `パスワードは${limit}文字以上で入力してください`,
  PASSWORD_TOO_LONG: (limit: number) => `パスワードは${limit}文字以下で入力してください`,
  PASSWORD_INVALID:
    "パスワードは小文字、大文字、数字、記特殊文字(!@#$%^&*()_+\\-=)を含めてください",
  PASSWORD_NOT_MATCH: "パスワードが一致しません",
  STRING_TOO_SHORT: (limit: number) => `文字数は${limit}文字以上で入力してください`,
  STRING_TOO_LONG: (limit: number) => `文字数は${limit}文字以下で入力してください`,
  PASSWORD_REQUIRED: "パスワードを入力してください",
  NAME_TOO_LONG: (limit: number) => `名前は${limit}文字以内で入力してください`,
  NAME_INVALID: "名前に無効な文字が含まれています",
  NAME_REQUIRED: "名前を入力してください",
  EMAIL_REQUIRED: "メールアドレスを入力してください",
  EMAIL_INVALID: "有効なメールアドレスを入力してください",
  PHONE_NUMBER_REQUIRED: "電話番号を入力してください",
  PHONE_NUMBER_INVALID: "有効な電話番号を入力してください",
  REQUIRED_FIELD: "必須項目です",
};

export const pageSize = {
  ordersList: 20,
  organizationApplicationList: 20,
  organizationProducts: 20,
  organizationList: 20,
  productFilteredList: 20,
  topicMessagesList: 20,
  topicsList: 20,
  invitations: 20,
  productsList: 20,
  usersList: 20,
  homeProductsList: 20,
  myPageProductsList: 20,
  categories: 100,
};

export const compensationTypeValues = [
  { label: "時給", value: "hour" },
  { label: "日給", value: "day" },
  { label: "月給", value: "month" },
];

export const compensationAmountValues = {
  day: [
    { label: "日 10000円未満", value: "lt10000" },
    { label: "日 10000~20000円", value: "10000-20000" },
    { label: "日 20000~30000円", value: "20000-30000" },
    { label: "日 30000~40000円", value: "30000-40000" },
    { label: "日 40000~50000円", value: "40000-50000" },
    { label: "日 50000円以上", value: "gt50000" },
  ],
  month: [
    { label: "月 20万円未満", value: "lt200000" },
    { label: "月 20~40万円", value: "200000-400000" },
    { label: "月 40~60万円", value: "400000-600000" },
    { label: "月 60~80万円", value: "600000-800000" },
    { label: "月 80~100万円", value: "800000-1000000" },
    { label: "月 100万円以上", value: "gt1000000" },
  ],
  hour: [
    { label: "時 2000円未満", value: "lt2000" },
    { label: "時 2000~3000円", value: "2000-3000" },
    { label: "時 3000~4000円", value: "3000-4000" },
    { label: "時 4000~5000円", value: "4000-5000" },
    { label: "時 5000~6000円", value: "5000-6000" },
    { label: "時 6000円以上", value: "gt6000" },
  ],
};

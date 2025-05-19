import {errorMessages} from '../../constants';
import {PasswordValidator} from './passwordValidator';
import {StringValidator} from './stringValidator';

export const validateName = (value: string) => {
  return new StringValidator({
    minLength: {value: 1, message: '名前は1文字以上で入力してください'},
    maxLength: {value: 100, message: '名前は100文字以内で入力してください'},
  }).validate(value);
};

export const validateEmail = (value: string) => {
  return new StringValidator({
    minLength: {value: 1, message: 'メールアドレスを入力してください'},
    maxLength: {value: 100, message: 'メールアドレスは100文字以内で入力してください'},
    regex: {
      value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      message: '有効なメールアドレスを入力してください',
    },
  }).validate(value);
};

export const validatePhone = (value: string) => {
  return new StringValidator({
    minLength: {value: 1, message: '電話番号を入力してください'},
    maxLength: {value: 100, message: '電話番号は100文字以内で入力してください'},
    regex: {value: /^\d{2}(?:-\d{4}-\d{4}|\d{7,9}|\d-\d{3,4}-\d{4})$/, message: '有効な電話番号を入力してください'},
  }).validate(value);
};

export const validatePassword = (value: string, repeatPassword?: string) => {
  return new PasswordValidator(repeatPassword).validate(value);
};

export const validateLoginPassword = (value: string) => {
  return new StringValidator({
    minLength: {value: 1, message: errorMessages.PASSWORD_REQUIRED},
    maxLength: {value: 100, message: 'パスワードは100文字以内で入力してください'},
  }).validate(value);
};

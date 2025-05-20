import {errorMessages, validationErrors} from '../../constants';
import {StringValidator} from './stringValidator';

export class PasswordValidator extends StringValidator {
  constructor(repeatPassword?: string) {
    super({
      minLength: {
        value: 8,
        message: validationErrors.PASSWORD_TOO_SHORT(8),
      },
      maxLength: {
        value: 64,
        message: validationErrors.PASSWORD_TOO_LONG(64),
      },
      regex: {
        value: /^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-=])[a-zA-Z0-9!@#$%^&*()_+\-=]+$/,
        message: validationErrors.PASSWORD_INVALID,
      },
    });
    if (repeatPassword)
      this.addRule({
        validate: value => value === repeatPassword,
        message: errorMessages.PASSWORD_NOT_MATCH,
      });
  }
}

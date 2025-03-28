import {errorMessages, validationErrors} from '../../constants';
import {Validator} from '.';

export class PasswordValidator extends Validator<string> {
  constructor(repeatPassword: string) {
    const minLength = 8;
    const maxLength = 24;
    super([
      {
        validate: value => value.length >= minLength,
        message: validationErrors.PASSWORD_TOO_SHORT(minLength),
      },
      {
        validate: value => value.length <= maxLength,
        message: validationErrors.PASSWORD_TOO_LONG(maxLength),
      },
      {
        validate: value => value === repeatPassword,
        message: errorMessages.PASSWORD_NOT_MATCH,
      },
      {
        validate: value => /^(?=.*[0-9])(?=.*[a-zA-Z])[a-zA-Z0-9]+$/.test(value),
        message: validationErrors.PASSWORD_INVALID,
      },
    ]);
  }
}

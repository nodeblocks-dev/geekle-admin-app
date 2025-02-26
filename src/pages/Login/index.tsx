export interface LoginBlockProps {
  isLoading: boolean;
  intendedUrl?: string;
  hasError: boolean;
  onActionLogin: (loginFormData: {
    email: string;
    password: string;
  }) => Promise<void>;
  onSuccessLogin: (redirect?: string) => void;
}

export interface LoginFormElements extends HTMLFormControlsCollection {
  email: HTMLInputElement;
  password: HTMLInputElement;
}
export interface LoginFormElement extends HTMLFormElement {
  readonly elements: LoginFormElements;
}

export function LoginBlock({
  isLoading,
  intendedUrl,
  hasError,
  onActionLogin,
  onSuccessLogin,
}: LoginBlockProps) {
  return (
    <div>
      <h1>LoginBlock</h1>
      <div>
        <form
          onSubmit={async (e: React.SyntheticEvent<LoginFormElement>) => {
            e.preventDefault();
            try {
              await onActionLogin({
                email: e.currentTarget.elements.email.value,
                password: e.currentTarget.elements.password.value,
              });
              onSuccessLogin(intendedUrl ? intendedUrl : '/');
            } catch (error) {
              console.error('You cannot login', error);
            }
          }}
        >
          <div>
            Email: <input type="text" name="email" />
          </div>
          <div>
            Password: <input type="password" name="password" />
          </div>
          <button type="submit" disabled={isLoading}>
            Login
          </button>
          <div>
            <a href="/reset-password-request">Reset Password</a>
          </div>
          {isLoading && <div>Logging in....</div>}
        </form>
      </div>
      {hasError && <div>Toast: Failed to login</div>}
    </div>
  );
}

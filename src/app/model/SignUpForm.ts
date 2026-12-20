export class SignUpForm {
  fullName: string;
  username: string;
  password: string;
  confirmPassword: string;
  avatar?: string;

  constructor(fullName: string, username: string, password: string, confirmPassword: string) {
    this.fullName = fullName;
    this.username = username;
    this.password = password;
    this.confirmPassword = confirmPassword;
  }
}

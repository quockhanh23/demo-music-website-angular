import {Component} from '@angular/core';
import {AuthService} from '../../service/auth.service';
import {SignUpForm} from '../../model/SignUpForm';
import {Router} from '@angular/router';
import {errorMessage} from '../../service/http-error';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
})
export class RegisterComponent {
  status = '';
  form: any = {};
  hide = true;
  submitting = false;
  signUpForm: SignUpForm;

  get passwordsMatch(): boolean {
    return !!this.form.confirmPassword && this.form.password === this.form.confirmPassword;
  }

  /** Rough strength: length plus variety of character kinds (0–4). */
  get strength(): { level: number, label: string } {
    const pw: string = this.form.password || '';
    let level = 0;
    if (pw.length >= 6) { level++; }
    if (pw.length >= 10) { level++; }
    if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) { level++; }
    if (/\d/.test(pw) && /[^A-Za-z0-9]/.test(pw)) { level++; }
    if (pw.length < 6) { level = 0; }
    return {level, label: ['Quá ngắn', 'Yếu', 'Trung bình', 'Khá', 'Mạnh'][level]};
  }

  constructor(private authService: AuthService,
              private router: Router) {
  }

  ngSubmit() {
    if (this.form.password !== this.form.confirmPassword) {
      this.status = 'Mật khẩu xác nhận không khớp.';
      return;
    }
    this.signUpForm = new SignUpForm(
      this.form.fullName,
      this.form.username,
      this.form.password,
      this.form.confirmPassword
    );
    this.submitting = true;
    this.status = '';
    this.authService.signUp(this.signUpForm).subscribe(ok => {
      this.submitting = false;
      if (ok) {
        this.authService.setData(true);
        this.router.navigate(['login']);
      } else {
        this.status = 'Đăng ký thất bại, vui lòng thử lại.';
      }
    }, err => {
      this.submitting = false;
      this.status = errorMessage(err, 'Đăng ký thất bại, vui lòng thử lại.');
    });
  }
}

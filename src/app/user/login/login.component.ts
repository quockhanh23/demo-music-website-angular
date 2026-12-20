import {Component, OnInit} from '@angular/core';
import {AuthService} from '../../service/auth.service';
import {TokenService} from '../../service/token.service';
import {SignInForm} from '../../model/SignInForm';
import {Router} from '@angular/router';
import {errorMessage} from '../../service/http-error';

@Component({
    selector: 'app-login',
    templateUrl: './login.component.html',
})
export class LoginComponent implements OnInit {
    status = '';
    form: any = {};
    hide = true;
    submitting = false;
    /** Shown after a successful registration redirected here. */
    check = false;
    signInForm: SignInForm;

    constructor(private authService: AuthService,
                private tokenService: TokenService,
                private router: Router) {
    }

    ngOnInit(): void {
        if (this.authService.getData()) {
            this.check = true;
        }
    }

    ngSubmit() {
        this.signInForm = new SignInForm(
            this.form.username,
            this.form.password
        );
        this.submitting = true;
        this.status = '';
        this.authService.signIn(this.signInForm).subscribe(data => {
            if (data && data.token) {
                localStorage.setItem('idUser', String(data.id));
                this.tokenService.setToken(data.token);
                this.tokenService.setName(data.username);
                this.router.navigate(['']).then(() => {
                    window.location.reload();
                });
            } else {
                this.submitting = false;
                this.status = 'Đăng nhập thất bại, vui lòng thử lại.';
            }
        }, err => {
            this.submitting = false;
            // Here a 401 means wrong credentials, not "please log in".
            this.status = err && err.status === 401
                ? 'Sai tên đăng nhập hoặc mật khẩu.'
                : errorMessage(err, 'Đăng nhập thất bại, vui lòng thử lại.');
        });
    }
}

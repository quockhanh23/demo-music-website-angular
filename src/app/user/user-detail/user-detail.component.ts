import {Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {NgForm} from '@angular/forms';
import {Subscription} from 'rxjs';
import {AuthService} from '../../service/auth.service';
import {User} from '../../model/user';
import {ChangePassword} from '../../model/ChangePassword';
import {errorMessage} from '../../service/http-error';
import {BannerType} from '../../shared/ui/ui.module';

type Tab = 'info' | 'password';

@Component({
  selector: 'app-user-detail',
  templateUrl: './user-detail.component.html',
  styleUrls: ['./user-detail.component.scss']
})
export class UserDetailComponent implements OnInit, OnDestroy {
  user?: User;
  status = '';
  loading = true;
  tab: Tab = 'info';

  /** Profile form (own profile only). */
  profile = {fullName: '', avatar: ''};
  profileStatus = '';
  profileStatusType: BannerType = 'success';
  savingProfile = false;

  /** Change-password form. */
  pw = {currentPassword: '', newPassword: '', confirmPassword: ''};
  hidePw = true;
  pwStatus = '';
  pwStatusType: BannerType = 'success';
  savingPw = false;

  @ViewChild('pwForm') pwForm: NgForm;

  private sub: Subscription;

  constructor(private authService: AuthService,
              private route: ActivatedRoute) {
  }

  ngOnInit(): void {
    // The id in the URL wins; the backend lets only the user themself or an admin see it.
    this.sub = this.route.paramMap.subscribe(params => {
      const idUser = params.get('id') || localStorage.getItem('idUser');
      if (!idUser) {
        this.loading = false;
        return;
      }
      this.loading = true;
      this.authService.getDetailUser(idUser).subscribe(rs => {
        this.setUser(rs);
        this.status = '';
        this.loading = false;
      }, err => {
        this.user = undefined;
        this.status = errorMessage(err);
        this.loading = false;
      });
    });
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }

  /** True when this is the logged-in user's own profile (only then can it be edited). */
  get isOwn(): boolean {
    return !!this.user && String(this.user.id) === localStorage.getItem('idUser');
  }

  get displayName(): string {
    return this.user ? this.user.fullName || this.user.username : '';
  }

  get initial(): string {
    return (this.displayName || '?').charAt(0).toUpperCase();
  }

  get isAdmin(): boolean {
    return !!this.user && (this.user.roles || []).includes('ADMIN');
  }

  get profileChanged(): boolean {
    return !!this.user && ((this.profile.fullName || '') !== (this.user.fullName || '')
      || (this.profile.avatar || '') !== (this.user.avatar || ''));
  }

  get pwMatch(): boolean {
    return !!this.pw.confirmPassword && this.pw.newPassword === this.pw.confirmPassword;
  }

  selectTab(tab: Tab) {
    this.tab = tab;
  }

  onAvatar(url: string) {
    this.profile.avatar = url;
  }

  resetProfile() {
    this.profile = {fullName: this.user.fullName || '', avatar: this.user.avatar || ''};
    this.profileStatus = '';
  }

  saveProfile() {
    if (this.savingProfile || !this.profileChanged) {
      return;
    }
    this.savingProfile = true;
    this.profileStatus = '';
    this.authService.updateProfile({
      fullName: (this.profile.fullName || '').trim(),
      avatar: this.profile.avatar || undefined
    }).subscribe(updated => {
      this.savingProfile = false;
      this.setUser(updated);
      this.profileStatusType = 'success';
      this.profileStatus = 'Đã lưu thông tin cá nhân.';
    }, err => {
      this.savingProfile = false;
      this.profileStatusType = 'error';
      this.profileStatus = errorMessage(err);
    });
  }

  changePassword() {
    if (this.savingPw) {
      return;
    }
    if (!this.pwMatch) {
      this.pwStatusType = 'error';
      this.pwStatus = 'Mật khẩu xác nhận không khớp.';
      return;
    }
    this.savingPw = true;
    this.pwStatus = '';
    this.authService.changePassword(new ChangePassword(this.pw.currentPassword, this.pw.newPassword, this.pw.confirmPassword))
      .subscribe(() => {
        this.savingPw = false;
        this.pwStatusType = 'success';
        this.pwStatus = 'Đổi mật khẩu thành công.';
        this.pwForm.resetForm();
        this.pw = {currentPassword: '', newPassword: '', confirmPassword: ''};
      }, err => {
        this.savingPw = false;
        this.pwStatusType = 'error';
        this.pwStatus = errorMessage(err, 'Không đổi được mật khẩu.');
      });
  }

  private setUser(user: User) {
    this.user = user;
    this.profile = {fullName: user.fullName || '', avatar: user.avatar || ''};
  }
}

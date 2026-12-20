import {Component, NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {MatButtonModule} from '@angular/material/button';
import {MatMenuModule} from '@angular/material/menu';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatIconModule} from '@angular/material/icon';
import {MatDividerModule} from '@angular/material/divider';
import {RouterModule} from '@angular/router';
import {ThemePickerModule} from '../theme-picker';
import {TokenService} from '../../service/token.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './nav-bar.component.html',
  styleUrls: ['./nav-bar.component.scss']
})
export class NavBarComponent {

  readonly links = [
    {path: '/', label: 'Trang chủ', icon: 'home', exact: true},
    {path: '/page-song', label: 'Bài hát', icon: 'library_music', exact: false},
    {path: '/page-category', label: 'Thể loại', icon: 'category', exact: false},
  ];

  readonly createLinks = [
    {path: '/create-song', label: 'Bài hát', icon: 'queue_music'},
    {path: '/create-category', label: 'Thể loại', icon: 'category'},
    {path: '/create-singer', label: 'Ca sĩ', icon: 'mic'},
  ];

  readonly isLogin: boolean;
  readonly name: string;
  readonly idUser: string;

  constructor(private tokenService: TokenService) {
    this.idUser = localStorage.getItem('idUser');
    this.isLogin = !!this.tokenService.getToken() && this.idUser != null;
    this.name = this.isLogin ? this.tokenService.getName() : null;
  }

  logout() {
    this.tokenService.signOut();
    window.location.href = '/';
  }
}

@NgModule({
  imports: [
    CommonModule,
    MatButtonModule,
    MatMenuModule,
    MatToolbarModule,
    MatDividerModule,
    RouterModule,
    ThemePickerModule,
    MatIconModule,
  ],
  exports: [NavBarComponent],
  declarations: [NavBarComponent]
})
export class NavBarModule {
}

import {MatIconModule} from '@angular/material/icon';
import {Component, NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {RouterModule} from '@angular/router';
import {TokenService} from '../../service/token.service';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  currentYear: number = new Date().getFullYear();

  constructor(private tokenService: TokenService) {
  }

  /** Read on each check so the links follow login/logout without a reload. */
  get isLogin(): boolean {
    return !!this.tokenService.getToken();
  }
}


@NgModule({
  imports: [CommonModule, RouterModule, MatIconModule],
  exports: [FooterComponent],
  declarations: [FooterComponent],
})
export class FooterModule {
}

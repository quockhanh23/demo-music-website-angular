import {Injectable} from '@angular/core';
import {CanActivate, Router, UrlTree} from '@angular/router';
import {TokenService} from './token.service';

/** Pages that only work for a logged-in user: send anonymous visitors to the login page. */
@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private tokenService: TokenService, private router: Router) {
  }

  canActivate(): boolean | UrlTree {
    return this.tokenService.getToken() ? true : this.router.parseUrl('/login');
  }
}

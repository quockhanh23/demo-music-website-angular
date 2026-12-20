import {Injectable} from '@angular/core';

const TOKEN_KEY = 'Token_Key';
const NAME_KEY = 'Name_Key';

@Injectable({
  providedIn: 'root'
})
export class TokenService {
  public setToken(token: string) {
    window.sessionStorage.removeItem(TOKEN_KEY);
    window.sessionStorage.setItem(TOKEN_KEY, token);
  }

  public getToken(): string {
    return window.sessionStorage.getItem(TOKEN_KEY);
  }

  public setName(name: string) {
    window.sessionStorage.removeItem(NAME_KEY);
    window.sessionStorage.setItem(NAME_KEY, name);
  }

  public getName(): string {
    return window.sessionStorage.getItem(NAME_KEY);
  }

  public signOut() {
    window.sessionStorage.clear();
    localStorage.removeItem('idUser');
  }
}

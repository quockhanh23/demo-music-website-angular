import {Injectable} from '@angular/core';
import {environment} from '../../environments/environment';
import {HttpClient} from '@angular/common/http';
import {SignUpForm} from '../model/SignUpForm';
import {Observable} from 'rxjs';
import {JwtResponse} from '../model/JwtResponse';
import {SignInForm} from '../model/SignInForm';
import {ChangePassword} from '../model/ChangePassword';
import {User} from '../model/user';

const API_URL = environment.API_LOCAL + 'users';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  /** Set after a successful registration so the login page can say so. */
  public data: boolean;

  constructor(private http: HttpClient) {
  }

  signUp(signUp: SignUpForm): Observable<boolean> {
    return this.http.post<boolean>(API_URL + '/register', signUp);
  }

  signIn(signIn: SignInForm): Observable<JwtResponse> {
    return this.http.post<JwtResponse>(API_URL + '/login', signIn);
  }

  changePassword(info: ChangePassword): Observable<boolean> {
    return this.http.put<boolean>(API_URL + '/changePassword', info);
  }

  updateProfile(info: { fullName?: string, avatar?: string }): Observable<User> {
    return this.http.put<User>(API_URL + '/updateProfile', info);
  }

  getDetailUser(idUser: any): Observable<User> {
    return this.http.get<User>(API_URL + '/getDetailUser', {params: {idUser: String(idUser)}});
  }

  setData(data: boolean) {
    this.data = data;
  }

  getData() {
    return this.data;
  }
}

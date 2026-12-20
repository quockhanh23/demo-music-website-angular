import {Injectable} from '@angular/core';
import {environment} from '../../environments/environment.prod';
import {HttpClient} from '@angular/common/http';
import {SignUpForm} from '../model/SignUpForm';
import {Observable} from 'rxjs';
import {JwtResponse} from '../model/JwtResponse';
import {SignInForm} from '../model/SignInForm';

const API_URL = environment.API_LOCAL + 'users';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  token?: any;

  constructor(private http: HttpClient) {
    this.token = localStorage.getItem('token');
  }

  signUp(signUp: SignUpForm): Observable<any> {
    return this.http.post<any>(API_URL + '/register', signUp);
  }

  signIn(signIn: SignInForm): Observable<JwtResponse> {
    return this.http.post<JwtResponse>(API_URL + '/login', signIn);
  }

  changePassword(info: any): Observable<JwtResponse> {
    return this.http.put<JwtResponse>(API_URL + '/change-password', info, {
      headers: {
        Authorization: `Bearer ${this.token}`,
      }
    });
  }

  changeAvatar(info: any): Observable<JwtResponse> {
    return this.http.put<JwtResponse>(API_URL + '/change-avata', info, {
      headers: {
        Authorization: `Bearer ${this.token}`,
      }
    });
  }

  getDetailUser(idUser: any): Observable<any> {
    return this.http.get<any>(API_URL + `/getDetailUser?idUser=${idUser}`);
  }

  public data: boolean;

  setData(data: boolean) {
    this.data = data;
  }

  getData() {
    return this.data;
  }
}

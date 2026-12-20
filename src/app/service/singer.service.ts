import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {environment} from '../../environments/environment.prod';
import {Singer} from '../model/Singer';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SingerService {

  private API_SINGER = environment.API_LOCAL + 'singers';
  token?: any;

  constructor(private http: HttpClient) {
    this.token = localStorage.getItem('token');
  }

  createSinger(singer: Singer, idUser: any): Observable<Singer> {
    return this.http.post<Singer>(this.API_SINGER + `?idUser=${idUser}`, singer, {
      headers: {
        Authorization: `Bearer ${this.token}`,
      }
    });
  }

  listSinger(): Observable<Singer[]> {
    return this.http.get<Singer[]>(this.API_SINGER + '/list', {
      headers: {
        Authorization: `Bearer ${this.token}`,
      }
    });
  }
}

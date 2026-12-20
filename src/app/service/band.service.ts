import {Injectable} from '@angular/core';
import {environment} from '../../environments/environment.prod';
import {HttpClient} from '@angular/common/http';
import {Band} from '../model/Band';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BandService {

  private API_BAND = environment.API_LOCAL + 'bands';
  token?: any;

  constructor(private http: HttpClient) {
    this.token = localStorage.getItem('token');
  }

  createBand(band: Band, idUser: any): Observable<Band> {
    return this.http.post<Band>(this.API_BAND + `?idUser=${idUser}`, band, {
      headers: {
        Authorization: `Bearer ${this.token}`,
      }
    });
  }

  editBand(idBand: any, idUser: any, band: Band): Observable<Band> {
    return this.http.post<Band>(this.API_BAND + `?idBand=${idBand}&idUser=${idUser}`, band, {
      headers: {
        Authorization: `Bearer ${this.token}`,
      }
    });
  }

  getDetailBand(idBand: any): Observable<Band> {
    return this.http.get<Band>(this.API_BAND + `?idBand=${idBand}`, {
      headers: {
        Authorization: `Bearer ${this.token}`,
      }
    });
  }

  getListBand(): Observable<Band[]> {
    return this.http.get<Band[]>(this.API_BAND + '/getListBand', {
      headers: {
        Authorization: `Bearer ${this.token}`,
      }
    });
  }
}

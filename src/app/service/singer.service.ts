import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {environment} from '../../environments/environment';
import {Singer} from '../model/Singer';
import {Observable} from 'rxjs';
import {map} from 'rxjs/operators';
import {Page} from '../model/Page';

@Injectable({
  providedIn: 'root'
})
export class SingerService {

  private API_SINGER = environment.API_LOCAL + 'singers';

  constructor(private http: HttpClient) {
  }

  createSinger(singer: Singer): Observable<Singer> {
    return this.http.post<Singer>(this.API_SINGER + '/createSinger', singer);
  }

  listSinger(): Observable<Singer[]> {
    return this.http.get<Page<Singer>>(this.API_SINGER + '/getAllPage', {params: {page: '0', size: '1000'}})
      .pipe(map(page => page ? page.content : []));
  }

  getDetailSinger(idSinger: number): Observable<Singer> {
    return this.http.get<Singer>(this.API_SINGER + '/getDetailSinger', {params: {idSinger: String(idSinger)}});
  }
}

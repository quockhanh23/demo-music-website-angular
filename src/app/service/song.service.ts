import {Injectable} from '@angular/core';
import {environment} from '../../environments/environment.prod';
import {HttpClient} from '@angular/common/http';
import {Song} from '../model/Song';
import {Observable} from 'rxjs';
import {SongDetail} from '../model/SongDetail';

@Injectable({
  providedIn: 'root'
})
export class SongService {

  private API_SONG = environment.API_LOCAL + 'songs';
  token?: any;

  constructor(private http: HttpClient) {
    this.token = localStorage.getItem('token');
  }

  createSong(song: Song): Observable<Song> {
    return this.http.post<Song>(this.API_SONG, song, {
      headers: {
        Authorization: `Bearer ${this.token}`,
      }
    });
  }

  pageSong(nextPage) {
    const params = nextPage;
    return this.http.get(this.API_SONG, {
      params,
      headers: {
        Authorization: `Bearer ${this.token}`,
      }
    });
  }

  detailSong(id: number): Observable<SongDetail> {
    return this.http.get<SongDetail>(this.API_SONG + '/' + id, {
      headers: {
        Authorization: `Bearer ${this.token}`,
      }
    });
  }

  likeSong(idSong: any, idUser: any) {
    return this.http.post(this.API_SONG + `/likeSong?idSong=${idSong}&idUser=${idUser}`, {}, {
      headers: {
        Authorization: `Bearer ${this.token}`,
      }
    });
  }
}

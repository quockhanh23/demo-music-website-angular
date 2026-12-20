import {Injectable} from '@angular/core';
import {environment} from '../../environments/environment';
import {HttpClient} from '@angular/common/http';
import {Song} from '../model/Song';
import {Observable} from 'rxjs';
import {Page} from '../model/Page';
import {LikeStatus} from '../model/LikeStatus';

@Injectable({
  providedIn: 'root'
})
export class SongService {

  private API_SONG = environment.API_LOCAL + 'songs';

  constructor(private http: HttpClient) {
  }

  createSong(song: Song): Observable<Song> {
    return this.http.post<Song>(this.API_SONG + '/createSong', song);
  }

  /** Null when the page is empty (backend answers 204). `sort` is Spring's "field,dir", e.g. "likeCount,desc". */
  pageSong(page: number, size: number, sort?: string): Observable<Page<Song> | null> {
    const params: { [key: string]: string } = {page: String(page), size: String(size)};
    if (sort) {
      params.sort = sort;
    }
    return this.http.get<Page<Song>>(this.API_SONG + '/getAllPage', {params});
  }

  /** Most liked first. */
  topLiked(size: number): Observable<Page<Song> | null> {
    return this.http.get<Page<Song>>(this.API_SONG + '/getTopLiked', {params: {page: '0', size: String(size)}});
  }

  /** Every filter is optional. */
  searchSong(filter: { keyword?: string, idCategory?: number }, page: number, size: number,
             sort?: string): Observable<Page<Song> | null> {
    const params: { [key: string]: string } = {page: String(page), size: String(size)};
    if (sort) {
      params.sort = sort;
    }
    if (filter.keyword) {
      params.keyword = filter.keyword;
    }
    if (filter.idCategory) {
      params.idCategory = String(filter.idCategory);
    }
    return this.http.get<Page<Song>>(this.API_SONG + '/search', {params});
  }

  detailSong(id: number): Observable<Song> {
    return this.http.get<Song>(this.API_SONG + '/getDetailSong', {params: {idSong: String(id)}});
  }

  getLikeStatus(idSong: number): Observable<LikeStatus> {
    return this.http.get<LikeStatus>(this.API_SONG + '/getLikeStatus', {params: {idSong: String(idSong)}});
  }

  likeSong(idSong: number): Observable<LikeStatus> {
    return this.http.post<LikeStatus>(this.API_SONG + '/likeSong', null, {params: {idSong: String(idSong)}});
  }

  unlikeSong(idSong: number): Observable<LikeStatus> {
    return this.http.delete<LikeStatus>(this.API_SONG + '/unlikeSong', {params: {idSong: String(idSong)}});
  }
}

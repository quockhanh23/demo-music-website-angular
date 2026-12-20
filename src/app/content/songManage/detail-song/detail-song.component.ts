import {Component, OnDestroy, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {of, Subscription} from 'rxjs';
import {catchError} from 'rxjs/operators';
import {Track} from '../../../../../projects/ngx-audio-player/src/lib/model/track.model';
import {SongService} from '../../../service/song.service';
import {SingerService} from '../../../service/singer.service';
import {CategoryService} from '../../../service/category.service';
import {TokenService} from '../../../service/token.service';
import {Song} from '../../../model/Song';
import {Singer} from '../../../model/Singer';
import {Category} from '../../../model/Category';
import {errorMessage} from '../../../service/http-error';

@Component({
  selector: 'app-detail-song',
  templateUrl: './detail-song.component.html',
  styleUrls: ['./detail-song.component.scss']
})
export class DetailSongComponent implements OnInit, OnDestroy {
  song: Song;
  singer: Singer;
  category: Category;
  /** Other songs of the same category. */
  related: Song[] = [];
  playlist: Track[] = [];
  liked = false;
  likeCount = 0;
  liking = false;
  copied = false;
  status = '';
  readonly isLogin: boolean;

  private idSong: number;
  private singerNames = new Map<number, string>();
  private subs = new Subscription();
  private loadSubs = new Subscription();
  private copiedTimer: any;

  constructor(private route: ActivatedRoute,
              private songService: SongService,
              private singerService: SingerService,
              private categoryService: CategoryService,
              private tokenService: TokenService) {
    this.isLogin = !!tokenService.getToken();
  }

  ngOnInit(): void {
    this.subs.add(this.singerService.listSinger().pipe(catchError(() => of([]))).subscribe(list =>
      (list || []).forEach(s => this.singerNames.set(s.id, s.stageName || s.realName))));
    this.subs.add(this.route.paramMap.subscribe(params => this.load(+params.get('id'))));
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
    this.loadSubs.unsubscribe();
    clearTimeout(this.copiedTimer);
  }

  get loading(): boolean {
    return !this.song && !this.status;
  }

  singerName(song: Song): string {
    return song && song.idSinger ? this.singerNames.get(song.idSinger) || '' : '';
  }

  toggleLike() {
    if (!this.tokenService.getToken()) {
      this.status = 'Vui lòng đăng nhập để thích bài hát.';
      return;
    }
    if (!this.song || this.liking) {
      return;
    }
    this.liking = true;
    const request = this.liked
      ? this.songService.unlikeSong(this.idSong)
      : this.songService.likeSong(this.idSong);
    request.subscribe(st => {
      this.liked = st.liked;
      this.likeCount = st.likeCount;
      this.liking = false;
    }, err => {
      this.liking = false;
      this.status = errorMessage(err);
    });
  }

  /** Copies the page link; falls back to a prompt where the clipboard API is unavailable. */
  share() {
    const url = location.href;
    const done = () => {
      this.copied = true;
      clearTimeout(this.copiedTimer);
      this.copiedTimer = setTimeout(() => this.copied = false, 2000);
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(url).then(done, () => window.prompt('Sao chép liên kết:', url));
    } else {
      window.prompt('Sao chép liên kết:', url);
    }
  }

  trackById(_: number, song: Song) {
    return song.id;
  }

  private load(id: number) {
    // Cancel requests of the previous song (e.g. clicking a related song).
    this.loadSubs.unsubscribe();
    this.loadSubs = new Subscription();
    this.idSong = id;
    this.song = undefined;
    this.singer = undefined;
    this.category = undefined;
    this.related = [];
    this.status = '';
    this.liked = false;

    this.loadSubs.add(this.songService.detailSong(id).subscribe(song => {
      this.song = song;
      this.likeCount = song.likeCount || 0;
      this.playlist = [{title: song.nameSong, link: song.mp3Url, duration: 0}];
      if (song.idSinger) {
        this.loadSubs.add(this.singerService.getDetailSinger(song.idSinger).subscribe(singer => this.singer = singer));
      }
      if (song.idCategory) {
        this.loadSubs.add(this.categoryService.getCategoryById(song.idCategory)
          .subscribe(category => this.category = category));
        this.loadSubs.add(this.songService.searchSong({idCategory: song.idCategory}, 0, 7, 'likeCount,desc')
          .pipe(catchError(() => of(null)))
          .subscribe(page => this.related = (page ? page.content : []).filter(s => s.id !== id).slice(0, 6)));
      }
    }, err => this.status = errorMessage(err)));
    this.loadSubs.add(this.songService.getLikeStatus(id).subscribe(st => {
      this.liked = st.liked;
      this.likeCount = st.likeCount;
    }, () => {
    }));
  }
}

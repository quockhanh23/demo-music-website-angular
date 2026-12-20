import {Component, OnInit} from '@angular/core';
import {Router} from '@angular/router';
import {forkJoin, of} from 'rxjs';
import {catchError} from 'rxjs/operators';
import {SongService} from '../service/song.service';
import {CategoryService} from '../service/category.service';
import {SingerService} from '../service/singer.service';
import {TokenService} from '../service/token.service';
import {Song} from '../model/Song';
import {Category} from '../model/Category';
import {errorMessage} from '../service/http-error';
import {tileColor} from '../shared/ui/tile-color';

@Component({
  selector: 'app-home',
  templateUrl: 'home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  newSongs: Song[] = [];
  topSongs: Song[] = [];
  categories: Category[] = [];
  stats = {songs: null as number, categories: null as number, singers: null as number};
  searchText = '';
  loaded = false;
  status = '';
  readonly isLogin: boolean;
  readonly skeletons = Array.from({length: 6});
  readonly bars = Array.from({length: 5});

  private singerNames = new Map<number, string>();

  constructor(private songService: SongService,
              private categoryService: CategoryService,
              private singerService: SingerService,
              private router: Router,
              tokenService: TokenService) {
    this.isLogin = !!tokenService.getToken();
  }

  ngOnInit(): void {
    const none = catchError(() => of(null));
    forkJoin([
      this.songService.pageSong(0, 6, 'createdAt,desc'),
      this.songService.topLiked(5),
    ]).subscribe(([recent, top]) => {
      this.newSongs = recent ? recent.content : [];
      this.stats.songs = recent && recent.page ? recent.page.totalElements : 0;
      this.topSongs = top ? top.content : [];
      this.loaded = true;
    }, err => {
      this.status = errorMessage(err);
      this.loaded = true;
    });
    this.categoryService.getPageCategory(0, 4).pipe(none).subscribe(page => {
      this.categories = page ? page.content : [];
      this.stats.categories = page && page.page ? page.page.totalElements : 0;
    });
    this.singerService.listSinger().pipe(none).subscribe(list => {
      (list || []).forEach(s => this.singerNames.set(s.id, s.stageName || s.realName));
      this.stats.singers = list ? list.length : 0;
    });
  }

  /** Most liked song, shown on the "now playing" card in the hero. */
  get featured(): Song {
    return this.topSongs[0];
  }

  singerName(song: Song): string {
    return song && song.idSinger ? this.singerNames.get(song.idSinger) || '' : '';
  }

  tileColor(category: Category): string {
    return tileColor(category.id);
  }

  search() {
    const q = (this.searchText || '').trim();
    this.router.navigate(['/page-song'], {queryParams: q ? {q} : {}});
  }

  trackById(_: number, item: { id?: number }) {
    return item.id;
  }
}

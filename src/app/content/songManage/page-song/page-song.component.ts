import {Component, OnDestroy, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {PageEvent} from '@angular/material/paginator';
import {Subject, Subscription} from 'rxjs';
import {debounceTime, distinctUntilChanged} from 'rxjs/operators';
import {SongService} from '../../../service/song.service';
import {CategoryService} from '../../../service/category.service';
import {SingerService} from '../../../service/singer.service';
import {TokenService} from '../../../service/token.service';
import {Song} from '../../../model/Song';
import {Category} from '../../../model/Category';
import {errorMessage} from '../../../service/http-error';

type ViewMode = 'grid' | 'list';
const VIEW_KEY = 'song-list-view';

@Component({
  selector: 'app-page-song',
  templateUrl: './page-song.component.html',
  styleUrls: ['./page-song.component.scss']
})
export class PageSongComponent implements OnInit, OnDestroy {
  songs: Song[] = [];
  totalElements = 0;
  pageIndex = 0;
  pageSize = 12;
  searchText = '';
  sort = 'createdAt,desc';
  readonly sortOptions = [
    {value: 'createdAt,desc', label: 'Mới nhất'},
    {value: 'nameSong,asc', label: 'Tên A → Z'},
    {value: 'likeCount,desc', label: 'Yêu thích nhất'},
  ];
  view: ViewMode = (localStorage.getItem(VIEW_KEY) as ViewMode) || 'grid';

  /** Category filter, kept in the URL (?idCategory=&name=) so links from other pages work. */
  idCategory: number = null;
  categoryName = '';
  categories: Category[] = [];
  /** id → display name, for the singer line under each song. */
  private singerNames = new Map<number, string>();
  private categoryNames = new Map<number, string>();

  status = '';
  loading = true;
  readonly isLogin: boolean;
  readonly skeletons = Array.from({length: 8});

  private search$ = new Subject<string>();
  private subs = new Subscription();

  constructor(private songService: SongService,
              private categoryService: CategoryService,
              private singerService: SingerService,
              private route: ActivatedRoute,
              private router: Router,
              tokenService: TokenService) {
    this.isLogin = !!tokenService.getToken();
  }

  ngOnInit(): void {
    this.categoryService.getListCategory().subscribe(list => {
      this.categories = list;
      list.forEach(c => this.categoryNames.set(c.id, c.nameCategory));
    });
    this.singerService.listSinger().subscribe(list =>
      list.forEach(s => this.singerNames.set(s.id, s.stageName || s.realName)));

    this.subs.add(this.search$.pipe(debounceTime(300), distinctUntilChanged()).subscribe(() => {
      this.pageIndex = 0;
      this.load();
    }));
    this.subs.add(this.route.queryParamMap.subscribe(params => {
      this.idCategory = params.get('idCategory') ? +params.get('idCategory') : null;
      this.categoryName = params.get('name') || '';
      // ?q= comes from the search box on the home page.
      if (params.has('q')) {
        this.searchText = params.get('q');
      }
      this.pageIndex = 0;
      this.load();
    }));
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  singerName(song: Song): string {
    return song.idSinger ? this.singerNames.get(song.idSinger) || '' : '';
  }

  categoryLabel(song: Song): string {
    return this.categoryNames.get(song.idCategory) || '';
  }

  get activeCategoryName(): string {
    return this.categoryNames.get(this.idCategory) || this.categoryName;
  }

  onSearch(text: string) {
    this.search$.next((text || '').trim());
  }

  clearSearch() {
    this.searchText = '';
    this.onSearch('');
  }

  selectCategory(category: Category | null) {
    this.router.navigate([], {
      queryParams: category ? {idCategory: category.id, name: category.nameCategory} : {}
    });
  }

  onSortChange() {
    this.pageIndex = 0;
    this.load();
  }

  setView(view: ViewMode) {
    this.view = view;
    localStorage.setItem(VIEW_KEY, view);
  }

  nextPage(event: PageEvent) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.load();
    window.scrollTo({top: 0, behavior: 'smooth'});
  }

  trackById(_: number, song: Song) {
    return song.id;
  }

  private load() {
    this.loading = true;
    const keyword = (this.searchText || '').trim();
    const request = keyword || this.idCategory
      ? this.songService.searchSong({keyword, idCategory: this.idCategory}, this.pageIndex, this.pageSize, this.sort)
      : this.songService.pageSong(this.pageIndex, this.pageSize, this.sort);
    request.subscribe(data => {
      this.songs = data ? data.content : [];
      this.totalElements = data && data.page ? data.page.totalElements : 0;
      this.status = '';
      this.loading = false;
    }, err => {
      this.songs = [];
      this.status = errorMessage(err);
      this.loading = false;
    });
  }
}

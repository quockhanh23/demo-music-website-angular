import {Component, OnDestroy, OnInit} from '@angular/core';
import {PageEvent} from '@angular/material/paginator';
import {forkJoin, of, Subject, Subscription} from 'rxjs';
import {catchError, debounceTime, distinctUntilChanged, map} from 'rxjs/operators';
import {Category} from '../../../model/Category';
import {CategoryService} from '../../../service/category.service';
import {SongService} from '../../../service/song.service';
import {TokenService} from '../../../service/token.service';
import {errorMessage} from '../../../service/http-error';
import {tileColor} from '../../../shared/ui/tile-color';


@Component({
  selector: 'app-page-category',
  templateUrl: './page-category.component.html',
  styleUrls: ['./page-category.component.scss']
})
export class PageCategoryComponent implements OnInit, OnDestroy {
  totalElements = 0;
  categorys: Category[] = [];
  /** Number of songs per category id; missing while it loads. */
  songCounts: { [id: number]: number } = {};
  searchText = '';
  status = '';
  pageSize = 12;
  pageIndex = 0;
  loading = true;
  readonly isLogin: boolean;
  readonly skeletons = Array.from({length: 8});

  private search$ = new Subject<string>();
  private subs = new Subscription();
  private countSub = Subscription.EMPTY;

  constructor(private categoryService: CategoryService,
              private songService: SongService,
              tokenService: TokenService) {
    this.isLogin = !!tokenService.getToken();
  }

  ngOnInit(): void {
    // Search on the server across all categories, not only within the page on screen.
    this.subs.add(this.search$.pipe(debounceTime(300), distinctUntilChanged()).subscribe(() => {
      this.pageIndex = 0;
      this.load();
    }));
    this.load();
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
    this.countSub.unsubscribe();
  }

  onSearch(text: string) {
    this.search$.next((text || '').trim());
  }

  clearSearch() {
    this.searchText = '';
    this.onSearch('');
  }

  tileColor(category: Category): string {
    return tileColor(category.id);
  }

  nextPage(event: PageEvent) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.load();
    window.scrollTo({top: 0, behavior: 'smooth'});
  }

  trackById(_: number, category: Category) {
    return category.id;
  }

  private load() {
    this.loading = true;
    const keyword = (this.searchText || '').trim();
    const request = keyword
      ? this.categoryService.searchCategory(keyword, this.pageIndex, this.pageSize)
      : this.categoryService.getPageCategory(this.pageIndex, this.pageSize);
    request.subscribe(data => {
      this.categorys = data ? data.content : [];
      this.totalElements = data && data.page ? data.page.totalElements : 0;
      this.status = '';
      this.loading = false;
      this.loadSongCounts();
    }, err => {
      this.categorys = [];
      this.status = errorMessage(err);
      this.loading = false;
    });
  }

  /** One size-1 search per category on screen; the page total is the song count. */
  private loadSongCounts() {
    this.countSub.unsubscribe();
    const missing = this.categorys.filter(c => this.songCounts[c.id] === undefined);
    if (!missing.length) {
      return;
    }
    this.countSub = forkJoin(missing.map(c =>
      this.songService.searchSong({idCategory: c.id}, 0, 1).pipe(
        map(page => page && page.page ? page.page.totalElements : 0),
        catchError(() => of(null))
      ))).subscribe(counts => counts.forEach((count, i) => {
        if (count !== null) {
          this.songCounts[missing[i].id] = count;
        }
      }));
  }
}

import {Injectable} from '@angular/core';
import {Location} from '@angular/common';
import {NavigationEnd, Router} from '@angular/router';
import {filter} from 'rxjs/operators';

/**
 * Knows whether the user reached the current page from another page of this app.
 * If so "back" means the browser's history; otherwise (opened from a link, a bookmark
 * or a refresh) going back would leave the site, so we go to a fallback route instead.
 */
@Injectable({providedIn: 'root'})
export class NavigationHistoryService {
  private navigations = 0;

  constructor(private router: Router, private location: Location) {
    this.router.events.pipe(filter(e => e instanceof NavigationEnd)).subscribe(() => this.navigations++);
  }

  get canGoBack(): boolean {
    return this.navigations > 1;
  }

  back(fallback: string = '/') {
    if (this.canGoBack) {
      this.location.back();
    } else {
      this.router.navigateByUrl(fallback);
    }
  }
}

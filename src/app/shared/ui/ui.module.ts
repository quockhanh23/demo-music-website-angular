import {ChangeDetectionStrategy, Component, Directive, ElementRef, HostListener, Input, NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {RouterModule} from '@angular/router';
import {MatCardModule} from '@angular/material/card';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import {NavigationHistoryService} from '../../service/navigation-history.service';
import {Song} from '../../model/Song';

/** Hides an <img> whose source fails to load, so the placeholder behind it shows instead. */
@Directive({selector: 'img[appHideOnError]'})
export class HideOnErrorDirective {
  constructor(private el: ElementRef<HTMLImageElement>) {
  }

  @HostListener('error')
  onError() {
    this.el.nativeElement.style.display = 'none';
  }
}

export type BannerType = 'success' | 'error' | 'info';

/** Coloured status line for forms and lists. Renders nothing without a message. */
@Component({
  selector: 'app-banner',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div *ngIf="message" class="banner" [ngClass]="type" role="status">
      <mat-icon>{{ icons[type] }}</mat-icon>
      <span>{{ message }}</span>
    </div>`
})
export class BannerComponent {
  @Input() message: string;
  @Input() type: BannerType = 'info';
  readonly icons = {success: 'check_circle', error: 'error_outline', info: 'info'};
}

/** Clickable song tile: cover, name, like count. */
@Component({
  selector: 'app-song-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <mat-card class="media-card" [routerLink]="['/detail-song', song.id]" tabindex="0">
      <div class="media-cover">
        <mat-icon>music_note</mat-icon>
        <img *ngIf="song.avatarSong" appHideOnError [src]="song.avatarSong" [alt]="song.nameSong" loading="lazy">
      </div>
      <div class="media-body">
        <h3 class="media-title" [title]="song.nameSong">{{ song.nameSong }}</h3>
        <div class="media-subtitle" *ngIf="subtitle" [title]="subtitle">{{ subtitle }}</div>
        <div class="media-meta">
          <mat-icon>favorite</mat-icon>
          <span>{{ song.likeCount || 0 }} lượt thích</span>
        </div>
      </div>
    </mat-card>`
})
export class SongCardComponent {
  @Input() song: Song;
  /** Second line under the title, e.g. the singer's name. */
  @Input() subtitle: string;
}

/**
 * "Back" button: returns to the previous page of the app, or to `fallback`
 * when the page was opened directly (so the user never leaves the site by accident).
 */
@Component({
  selector: 'app-back-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button type="button" mat-button class="back-button" (click)="history.back(fallback)">
      <mat-icon>arrow_back</mat-icon>
      <span>{{ label }}</span>
    </button>`
})
export class BackButtonComponent {
  /** Route used when there is no previous page inside the app. */
  @Input() fallback = '/';
  @Input() label = 'Quay lại';

  constructor(public history: NavigationHistoryService) {
  }
}

@NgModule({
  imports: [CommonModule, RouterModule, MatCardModule, MatIconModule, MatButtonModule],
  declarations: [BannerComponent, SongCardComponent, HideOnErrorDirective, BackButtonComponent],
  exports: [BannerComponent, SongCardComponent, HideOnErrorDirective, BackButtonComponent]
})
export class UiModule {
}

import {Component, ElementRef, EventEmitter, Input, NgModule, Output, ViewChild} from '@angular/core';
import {CommonModule} from '@angular/common';
import {AngularFireStorage} from '@angular/fire/storage';
import {finalize} from 'rxjs/operators';
import {MatProgressBarModule} from '@angular/material/progress-bar';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';

/**
 * Uploads a file to Firebase Storage and emits its download URL via `giveURLtoCreate`.
 * Used as <app-upload-avatar> (images) and <app-upload-file> (mp3).
 */
@Component({
  selector: 'app-upload-file',
  template: `
    <input #fileInput type="file" hidden [accept]="accept" (change)="onFileSelected($event)">

    <!-- Large square drop area (song cover) -->
    <ng-container *ngIf="variant === 'cover'">
      <button type="button" class="cover-drop" [class.filled]="hasImage" [disabled]="uploading"
              (click)="fileInput.click()" [attr.aria-label]="label">
        <img *ngIf="(url || current) && !imageFailed" [src]="url || current" alt="" (error)="imageFailed = true">
        <span class="cover-hint">
          <mat-icon>add_photo_alternate</mat-icon>
          <span>{{ hasImage ? 'Đổi ảnh' : label }}</span>
          <small *ngIf="imageFailed && !url">Ảnh hiện tại không tải được</small>
        </span>
      </button>
      <mat-progress-bar *ngIf="uploading" mode="determinate" [value]="progress"></mat-progress-bar>
      <div class="upload-error" *ngIf="error">{{ error }}</div>
    </ng-container>

    <!-- Dashed box (audio file) -->
    <ng-container *ngIf="variant === 'box'">
      <button type="button" class="file-box" [class.done]="url && !uploading" [disabled]="uploading"
              (click)="fileInput.click()">
        <mat-icon class="file-box-icon">{{ url && !uploading ? 'check_circle' : 'audio_file' }}</mat-icon>
        <span class="file-box-text">
          <b>{{ fileName || label }}</b>
          <small>{{ uploading ? ('Đang tải lên… ' + (progress | number:'1.0-0') + '%')
                    : url ? 'Đã tải lên · bấm để chọn file khác' : 'MP3, WAV, OGG…' }}</small>
        </span>
      </button>
      <mat-progress-bar *ngIf="uploading" mode="determinate" [value]="progress"></mat-progress-bar>
      <div class="upload-error" *ngIf="error">{{ error }}</div>
    </ng-container>

    <!-- Compact row: small preview + button -->
    <div class="upload" *ngIf="variant === 'inline'">
      <div class="preview" *ngIf="isImage">
        <img *ngIf="hasImage; else placeholder" [src]="url || current" alt="" (error)="imageFailed = true">
        <ng-template #placeholder><mat-icon>image</mat-icon></ng-template>
      </div>
      <div class="upload-body">
        <button type="button" mat-stroked-button [disabled]="uploading" (click)="fileInput.click()">
          <mat-icon>{{ isImage ? 'add_photo_alternate' : 'upload_file' }}</mat-icon>
          {{ (url || current) ? 'Chọn lại' : label }}
        </button>
        <div class="file-name" *ngIf="fileName">
          <mat-icon *ngIf="url && !uploading" class="done">check_circle</mat-icon>
          <span>{{ fileName }}</span>
        </div>
        <mat-progress-bar *ngIf="uploading" mode="determinate" [value]="progress"></mat-progress-bar>
        <div class="upload-error" *ngIf="error">{{ error }}</div>
      </div>
    </div>
  `,
  styles: [`
    :host { display: block; margin-bottom: 16px; }
    .upload { display: flex; align-items: center; gap: 16px; }
    .preview {
      flex: none; width: 88px; height: 88px; border-radius: 10px; overflow: hidden;
      background: var(--soft); display: flex; align-items: center; justify-content: center;
    }
    .preview img { width: 100%; height: 100%; object-fit: cover; }
    .preview .mat-icon { opacity: 0.4; }
    .upload-body { flex: 1; min-width: 0; display: flex; flex-direction: column; align-items: flex-start; gap: 8px; }
    .upload-body .mat-progress-bar { width: 100%; }
    .file-name { display: flex; align-items: center; gap: 4px; max-width: 100%; font-size: 13px; opacity: 0.8; }
    .file-name span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .file-name .done { color: var(--success); font-size: 18px; width: 18px; height: 18px; }
    .upload-error { margin-top: 6px; color: var(--error); font-size: 13px; }
    .mat-stroked-button .mat-icon { margin-right: 6px; }
    .mat-progress-bar { margin-top: 8px; border-radius: 2px; }

    button.cover-drop, button.file-box {
      font: inherit; color: inherit; cursor: pointer; width: 100%;
      border: 2px dashed var(--line); background: var(--soft);
      transition: border-color 0.15s ease, background 0.15s ease;
    }
    button.cover-drop:hover, button.file-box:hover,
    button.cover-drop:focus-visible, button.file-box:focus-visible { border-color: currentColor; outline: none; }
    button.cover-drop:disabled, button.file-box:disabled { cursor: progress; }

    .cover-drop {
      position: relative; display: block; padding: 0; aspect-ratio: 1 / 1;
      border-radius: var(--radius); overflow: hidden;
    }
    .cover-drop img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
    .cover-hint {
      position: absolute; inset: 0; display: flex; flex-direction: column;
      align-items: center; justify-content: center; gap: 8px; font-size: 14px; font-weight: 500;
    }
    .cover-hint small { font-size: 12px; font-weight: 400; opacity: 0.7; }
    .cover-hint .mat-icon { font-size: 40px; width: 40px; height: 40px; opacity: 0.55; }
    .cover-drop.filled { border-style: solid; }
    .cover-drop.filled .cover-hint { color: #fff; background: rgba(0, 0, 0, 0.45); opacity: 0; transition: opacity 0.15s ease; }
    .cover-drop.filled:hover .cover-hint, .cover-drop.filled:focus-visible .cover-hint { opacity: 1; }
    .cover-drop.filled .cover-hint .mat-icon { opacity: 1; }

    .file-box {
      display: flex; align-items: center; gap: 14px; padding: 16px; text-align: left;
      border-radius: var(--radius-sm);
    }
    .file-box.done { border-style: solid; }
    .file-box-icon { flex: none; font-size: 32px; width: 32px; height: 32px; opacity: 0.6; }
    .file-box.done .file-box-icon { color: var(--success); opacity: 1; }
    .file-box-text { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
    .file-box-text b { font-weight: 500; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .file-box-text small { font-size: 12px; opacity: 0.65; }
  `]
})
export class UploadFileComponent {
  @Input() accept = 'audio/*';
  @Input() folder = 'files';
  @Input() label = 'Chọn file';
  /** inline: small preview + button; cover: large square image picker; box: dashed file picker. */
  @Input() variant: 'inline' | 'cover' | 'box' = 'inline';
  /** Image already saved (e.g. when editing), shown until a new one is uploaded. */
  @Input() set current(value: string) {
    this._current = value;
    this.imageFailed = false; // a new URL deserves a fresh try
  }
  get current(): string {
    return this._current;
  }
  private _current: string;
  @Output() giveURLtoCreate = new EventEmitter<string>();

  @ViewChild('fileInput', {static: true}) fileInput: ElementRef<HTMLInputElement>;

  uploading = false;
  progress = 0;
  url: string;
  fileName: string;
  error: string;

  constructor(private storage: AngularFireStorage) {
  }

  /** The current image URL is dead: show the picker hint instead of an empty box. */
  imageFailed = false;

  get hasImage(): boolean {
    return !!(this.url || this.current) && !this.imageFailed;
  }

  get isImage(): boolean {
    return this.accept.startsWith('image');
  }

  /** Clears the chosen file and preview, e.g. after the parent form was submitted. */
  reset() {
    this.fileInput.nativeElement.value = '';
    this.url = null;
    this.fileName = null;
    this.error = null;
    this.imageFailed = false;
    this.progress = 0;
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files && input.files[0];
    if (!file) {
      return;
    }
    this.error = null;
    this.url = null;
    this.fileName = file.name;
    this.uploading = true;
    this.progress = 0;
    const path = `${this.folder}/${Date.now()}_${file.name}`;
    const ref = this.storage.ref(path);
    const task = this.storage.upload(path, file);
    task.percentageChanges().subscribe(p => this.progress = p || 0);
    task.snapshotChanges().pipe(
      finalize(() => {
        ref.getDownloadURL().subscribe(url => {
          this.uploading = false;
          this.imageFailed = false;
          this.url = url;
          this.giveURLtoCreate.emit(url);
        }, () => this.fail());
      })
    ).subscribe({error: () => this.fail()});
  }

  private fail() {
    this.uploading = false;
    this.error = 'Tải lên thất bại, vui lòng thử lại.';
  }
}

@Component({
  selector: 'app-upload-avatar',
  template: `
    <app-upload-file accept="image/*" folder="avatars" [label]="label" [variant]="variant" [current]="current"
                     (giveURLtoCreate)="giveURLtoCreate.emit($event)"></app-upload-file>`
})
export class UploadAvatarComponent {
  @Input() current: string;
  @Input() label = 'Chọn ảnh';
  @Input() variant: 'inline' | 'cover' = 'inline';
  @Output() giveURLtoCreate = new EventEmitter<string>();
  @ViewChild(UploadFileComponent, {static: true}) upload: UploadFileComponent;

  reset() {
    this.upload.reset();
  }
}

@NgModule({
  imports: [CommonModule, MatProgressBarModule, MatButtonModule, MatIconModule],
  declarations: [UploadFileComponent, UploadAvatarComponent],
  exports: [UploadFileComponent, UploadAvatarComponent]
})
export class UploadModule {
}

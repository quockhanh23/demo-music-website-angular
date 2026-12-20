import {Component, OnInit, ViewChild} from '@angular/core';
import {NgForm} from '@angular/forms';
import {Category} from '../../../model/Category';
import {Singer} from '../../../model/Singer';
import {Song} from '../../../model/Song';
import {CategoryService} from '../../../service/category.service';
import {SongService} from '../../../service/song.service';
import {SingerService} from '../../../service/singer.service';
import {errorMessage} from '../../../service/http-error';
import {BannerType} from '../../../shared/ui/ui.module';
import {UploadAvatarComponent, UploadFileComponent} from '../../../shared/upload/upload-file.component';

@Component({
  selector: 'app-create-song',
  templateUrl: './create-song.component.html'
})
export class CreateSongComponent implements OnInit {
  form: any = {};
  listCTGS: Category[] = [];
  listSinger: Singer[] = [];
  status = '';
  statusType: BannerType = 'info';
  submitting = false;

  @ViewChild(UploadAvatarComponent) avatarUpload: UploadAvatarComponent;
  @ViewChild(UploadFileComponent) mp3Upload: UploadFileComponent;

  constructor(private categoryService: CategoryService,
              private songService: SongService,
              private singerService: SingerService) {
  }

  ngOnInit(): void {
    this.singerService.listSinger().subscribe(list => this.listSinger = list,
      err => this.setStatus(errorMessage(err), 'error'));
    this.categoryService.getListCategory().subscribe(list => this.listCTGS = list,
      err => this.setStatus(errorMessage(err), 'error'));
  }

  onSubmit(f: NgForm) {
    if (!this.form.mp3Url) {
      this.setStatus('Vui lòng tải file nhạc lên.', 'error');
      return;
    }
    const song = new Song(this.form.nameSong, this.form.avatarSong, this.form.mp3Url,
      this.form.idCategory, this.form.idSinger || undefined);
    this.submitting = true;
    this.songService.createSong(song).subscribe(() => {
      this.submitting = false;
      this.setStatus('Đã thêm bài hát.', 'success');
      f.resetForm();
      this.form = {};
      this.avatarUpload.reset();
      this.mp3Upload.reset();
    }, err => {
      this.submitting = false;
      this.setStatus(errorMessage(err), 'error');
    });
  }

  onChangeAvatar(url: string) {
    this.form.avatarSong = url;
  }

  onChangeFileMp3(url: string) {
    this.form.mp3Url = url;
  }

  private setStatus(message: string, type: BannerType) {
    this.status = message;
    this.statusType = type;
  }
}

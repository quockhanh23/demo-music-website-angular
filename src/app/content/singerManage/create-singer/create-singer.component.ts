import {Component, ViewChild} from '@angular/core';
import {NgForm} from '@angular/forms';
import {Singer} from '../../../model/Singer';
import {SingerService} from '../../../service/singer.service';
import {errorMessage} from '../../../service/http-error';
import {BannerType} from '../../../shared/ui/ui.module';
import {UploadAvatarComponent} from '../../../shared/upload/upload-file.component';

@Component({
  selector: 'app-create-singer',
  templateUrl: './create-singer.component.html'
})
export class CreateSingerComponent {
  form: any = {};
  status = '';
  statusType: BannerType = 'info';
  submitting = false;
  readonly maxDate = new Date();

  @ViewChild(UploadAvatarComponent) avatarUpload: UploadAvatarComponent;

  constructor(private singerService: SingerService) {
  }

  ngSubmit(f: NgForm) {
    if (!this.form.avatarSinger) {
      this.setStatus('Vui lòng tải ảnh ca sĩ.', 'error');
      return;
    }
    const singer = new Singer(this.form.stageName, this.form.realName, this.form.dateOfBirth,
      this.form.description, this.form.avatarSinger);
    this.submitting = true;
    this.singerService.createSinger(singer).subscribe(() => {
      this.submitting = false;
      this.setStatus('Đã thêm ca sĩ.', 'success');
      f.resetForm();
      this.form = {};
      this.avatarUpload.reset();
    }, err => {
      this.submitting = false;
      this.setStatus(errorMessage(err), 'error');
    });
  }

  onChangeAvatar(url: string) {
    this.form.avatarSinger = url;
  }

  private setStatus(message: string, type: BannerType) {
    this.status = message;
    this.statusType = type;
  }
}

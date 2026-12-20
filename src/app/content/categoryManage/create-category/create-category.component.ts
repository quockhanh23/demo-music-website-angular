import {Component, ViewChild} from '@angular/core';
import {NgForm} from '@angular/forms';
import {CategoryService} from '../../../service/category.service';
import {Category} from '../../../model/Category';
import {errorMessage} from '../../../service/http-error';
import {BannerType} from '../../../shared/ui/ui.module';
import {UploadAvatarComponent} from '../../../shared/upload/upload-file.component';

@Component({
  selector: 'app-create-category',
  templateUrl: './create-category.component.html'
})
export class CreateCategoryComponent {
  form: any = {};
  status = '';
  statusType: BannerType = 'info';
  submitting = false;

  @ViewChild(UploadAvatarComponent) avatarUpload: UploadAvatarComponent;

  constructor(private categoryService: CategoryService) {
  }

  ngSubmit(f: NgForm) {
    if (!this.form.avatarCategory) {
      this.setStatus('Vui lòng tải ảnh cho thể loại.', 'error');
      return;
    }
    this.submitting = true;
    this.categoryService.createCategory(new Category(this.form.nameCategory, this.form.avatarCategory)).subscribe(() => {
      this.submitting = false;
      this.setStatus('Đã tạo thể loại.', 'success');
      f.resetForm();
      this.form = {};
      this.avatarUpload.reset();
    }, err => {
      this.submitting = false;
      this.setStatus(errorMessage(err), 'error');
    });
  }

  onChangeAvatar(url: string) {
    this.form.avatarCategory = url;
  }

  private setStatus(message: string, type: BannerType) {
    this.status = message;
    this.statusType = type;
  }
}

import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {Category} from '../../../model/Category';
import {CategoryService} from '../../../service/category.service';
import {errorMessage} from '../../../service/http-error';
import {BannerType} from '../../../shared/ui/ui.module';

@Component({
  selector: 'app-update-category',
  templateUrl: './update-category.component.html'
})
export class UpdateCategoryComponent implements OnInit {
  /** Saved state. */
  category: Category;
  /** Edited copy bound to the form. */
  form: Category = new Category();
  status = '';
  statusType: BannerType = 'info';
  submitting = false;

  constructor(private categoryService: CategoryService,
              private route: ActivatedRoute) {
  }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.categoryService.getCategoryById(+params.get('id')).subscribe(result => {
        this.category = result;
        this.form = {...result};
      }, err => this.setStatus(errorMessage(err), 'error'));
    });
  }

  updateCategory() {
    if (!this.category) {
      return;
    }
    this.submitting = true;
    this.categoryService.editCategory(this.category.id, this.form).subscribe(result => {
      this.submitting = false;
      this.category = result;
      this.form = {...result};
      this.setStatus('Đã lưu thay đổi.', 'success');
    }, err => {
      this.submitting = false;
      this.setStatus(errorMessage(err), 'error');
    });
  }

  onAvatar(url: string) {
    this.form.avatarCategory = url;
  }

  private setStatus(message: string, type: BannerType) {
    this.status = message;
    this.statusType = type;
  }
}

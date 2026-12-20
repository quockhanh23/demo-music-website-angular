import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {environment} from '../../environments/environment';
import {Category} from '../model/Category';
import {Observable} from 'rxjs';
import {map} from 'rxjs/operators';
import {Page} from '../model/Page';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  private API_CATEGORY = environment.API_LOCAL + 'categories';

  constructor(private http: HttpClient) {
  }

  createCategory(category: Category): Observable<Category> {
    return this.http.post<Category>(this.API_CATEGORY + '/createCategory', category);
  }

  /** Null when the page is empty (backend answers 204). */
  getPageCategory(page: number, size: number): Observable<Page<Category> | null> {
    return this.http.get<Page<Category>>(this.API_CATEGORY + '/getAllPage', {
      params: {page: String(page), size: String(size)}
    });
  }

  searchCategory(keyword: string, page: number, size: number): Observable<Page<Category> | null> {
    return this.http.get<Page<Category>>(this.API_CATEGORY + '/search', {
      params: {keyword, page: String(page), size: String(size)}
    });
  }

  getListCategory(): Observable<Category[]> {
    return this.getPageCategory(0, 1000).pipe(map(page => page ? page.content : []));
  }

  editCategory(idCategory: number, category: Category): Observable<Category> {
    return this.http.put<Category>(this.API_CATEGORY + '/updateCategory', category, {
      params: {idCategory: String(idCategory)}
    });
  }

  getCategoryById(id: number): Observable<Category> {
    return this.http.get<Category>(this.API_CATEGORY + '/getDetailCategory', {
      params: {idCategory: String(id)}
    });
  }
}

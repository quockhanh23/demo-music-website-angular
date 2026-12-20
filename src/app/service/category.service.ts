import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {environment} from '../../environments/environment.prod';
import {Category} from '../model/Category';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  private API_CATEGORY = environment.API_LOCAL + 'categories';
  token?: any;

  constructor(private http: HttpClient) {
    this.token = localStorage.getItem('token');
  }

  createCategory(category: Category, idUser: any): Observable<Category> {
    return this.http.post<Category>(this.API_CATEGORY + `?idUser=${idUser}`, category, {
      headers: {
        Authorization: `Bearer ${this.token}`,
      }
    });
  }

  getPageCategory(request) {
    const params = request;
    return this.http.get(this.API_CATEGORY, {
      params,
      headers: {
        Authorization: `Bearer ${this.token}`,
      }
    });
  }

  searchCategory(request, search) {
    const params = request;
    const nameCategory = search;
    return this.http.get(this.API_CATEGORY + '/search/' + nameCategory, {
      params,
      headers: {
        Authorization: `Bearer ${this.token}`,
      }
    });
  }

  getListCategory(): Observable<Category[]> {
    return this.http.get<Category[]>(this.API_CATEGORY + '/list', {
      headers: {
        Authorization: `Bearer ${this.token}`,
      }
    });
  }

  editCategory(idCategory: any, idUser: any, category: Category): Observable<Category> {
    return this.http.put<Category>(this.API_CATEGORY + `?idCategory=${idCategory}&idUser=${idUser}`, category, {
      headers: {
        Authorization: `Bearer ${this.token}`,
      }
    });
  }

  getCategoryById(id: number): Observable<Category> {
    return this.http.get<Category>(`${this.API_CATEGORY}/${id}`, {
      headers: {
        Authorization: `Bearer ${this.token}`,
      }
    });
  }
}

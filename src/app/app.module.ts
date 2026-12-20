import {BrowserModule} from '@angular/platform-browser';
import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {AppComponent} from './app.component';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatIconModule} from '@angular/material/icon';
import {MatRadioModule} from '@angular/material/radio';
import {MatCheckboxModule} from '@angular/material/checkbox';
import {MatSlideToggleModule} from '@angular/material/slide-toggle';
import {MatCardModule} from '@angular/material/card';
import {HomeComponent} from './home/home.component';
import {HttpClientModule} from '@angular/common/http';
import {NgxAudioPlayerModule} from 'projects/ngx-audio-player/src/public_api';
import {MatButtonModule} from '@angular/material/button';
import {NavBarModule} from './shared/navbar';
import {FooterModule} from './shared/footer';
import {RegisterComponent} from './user/register/register.component';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {LoginComponent} from './user/login/login.component';
import {httpInterceptorProviders} from './service/auth.interceptor';
import {AngularFireStorageModule} from '@angular/fire/storage';
import {AngularFireModule} from '@angular/fire';
import {environment} from '../environments/environment.prod';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import {CreateCategoryComponent} from './content/categoryManage/create-category/create-category.component';
import {PageCategoryComponent} from './content/categoryManage/page-category/page-category.component';
import {MatPaginatorModule} from '@angular/material/paginator';
import {Ng2SearchPipeModule} from 'ng2-search-filter';
import {CreateSongComponent} from './content/songManage/create-song/create-song.component';
import {PageSongComponent} from './content/songManage/page-song/page-song.component';
import {MatProgressBarModule} from '@angular/material/progress-bar';
import {MatSelectModule} from '@angular/material/select';
import {UpdateCategoryComponent} from './content/categoryManage/update-category/update-category.component';
import {CreateSingerComponent} from './content/singerManage/create-singer/create-singer.component';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {MatNativeDateModule} from '@angular/material/core';
import {CreateBandComponent} from './content/bandManage/create-band/create-band.component';
import {DetailSongComponent} from './content/songManage/detail-song/detail-song.component';
import {UserDetailComponent} from './user/user-detail/user-detail.component';


export const appRoutes: Routes = [
  {path: '', component: HomeComponent, data: {title: 'Home'}},
  {path: 'register', component: RegisterComponent, data: {title: 'Register'}},
  {path: 'login', component: LoginComponent, data: {title: 'Login'}},
  {path: 'create-category', component: CreateCategoryComponent, data: {title: 'Create-Category'}},
  {path: 'page-category', component: PageCategoryComponent, data: {title: 'Page-Category'}},
  {path: 'create-song', component: CreateSongComponent, data: {title: 'Create-Song'}},
  {path: 'create-band', component: CreateBandComponent},
  {path: 'page-song', component: PageSongComponent},
  {path: 'update-category/:id', component: UpdateCategoryComponent, data: {title: 'Update-Category'}},
  {path: 'detail-song/:id', component: DetailSongComponent},
  {path: 'create-singer', component: CreateSingerComponent},
  {path: 'detailUser/:id', component: UserDetailComponent},
];

@NgModule({
  declarations: [AppComponent, HomeComponent, RegisterComponent, LoginComponent, CreateCategoryComponent, PageCategoryComponent, CreateSongComponent, PageSongComponent, UpdateCategoryComponent, CreateSingerComponent, CreateBandComponent, DetailSongComponent, UserDetailComponent],
  imports: [
    HttpClientModule,
    BrowserModule,
    MatCardModule,
    FormsModule,
    MatToolbarModule,
    MatIconModule,
    MatInputModule,
    MatRadioModule,
    MatCheckboxModule,
    MatSlideToggleModule,
    MatButtonModule,
    BrowserAnimationsModule,
    NavBarModule, FooterModule,
    MatNativeDateModule,
    NgxAudioPlayerModule,
    AngularFireStorageModule,
    AngularFireModule.initializeApp(environment.firebaseConfig),
    RouterModule.forRoot(appRoutes, {useHash: false}), MatFormFieldModule, ReactiveFormsModule, MatProgressSpinnerModule, MatPaginatorModule, Ng2SearchPipeModule, MatProgressBarModule, MatSelectModule, MatDatepickerModule
  ],
  providers: [httpInterceptorProviders],
  bootstrap: [AppComponent]
})

export class AppModule {
}

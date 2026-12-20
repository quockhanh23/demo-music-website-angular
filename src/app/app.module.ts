import {NgModule} from '@angular/core';
import {BrowserModule} from '@angular/platform-browser';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {HttpClientModule} from '@angular/common/http';
import {FormsModule} from '@angular/forms';
import {RouterModule, Routes} from '@angular/router';
import {AngularFireModule} from '@angular/fire';
import {AngularFireStorageModule} from '@angular/fire/storage';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import {MatNativeDateModule} from '@angular/material/core';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatIconModule} from '@angular/material/icon';
import {MatInputModule} from '@angular/material/input';
import {MatPaginatorModule} from '@angular/material/paginator';
import {MatSelectModule} from '@angular/material/select';
import {NgxAudioPlayerModule} from 'projects/ngx-audio-player/src/public_api';
import {environment} from '../environments/environment';

import {AppComponent} from './app.component';
import {HomeComponent} from './home/home.component';
import {RegisterComponent} from './user/register/register.component';
import {LoginComponent} from './user/login/login.component';
import {UserDetailComponent} from './user/user-detail/user-detail.component';
import {CreateCategoryComponent} from './content/categoryManage/create-category/create-category.component';
import {PageCategoryComponent} from './content/categoryManage/page-category/page-category.component';
import {UpdateCategoryComponent} from './content/categoryManage/update-category/update-category.component';
import {CreateSingerComponent} from './content/singerManage/create-singer/create-singer.component';
import {CreateSongComponent} from './content/songManage/create-song/create-song.component';
import {PageSongComponent} from './content/songManage/page-song/page-song.component';
import {DetailSongComponent} from './content/songManage/detail-song/detail-song.component';
import {NavBarModule} from './shared/navbar';
import {FooterModule} from './shared/footer';
import {UploadModule} from './shared/upload/upload-file.component';
import {UiModule} from './shared/ui/ui.module';
import {httpInterceptorProviders} from './service/auth.interceptor';
import {AuthGuard} from './service/auth.guard';

export const appRoutes: Routes = [
  {path: '', component: HomeComponent},
  {path: 'register', component: RegisterComponent},
  {path: 'login', component: LoginComponent},
  {path: 'page-song', component: PageSongComponent},
  {path: 'detail-song/:id', component: DetailSongComponent},
  {path: 'page-category', component: PageCategoryComponent},
  {path: 'create-category', component: CreateCategoryComponent, canActivate: [AuthGuard]},
  {path: 'update-category/:id', component: UpdateCategoryComponent, canActivate: [AuthGuard]},
  {path: 'create-song', component: CreateSongComponent, canActivate: [AuthGuard]},
  {path: 'create-singer', component: CreateSingerComponent, canActivate: [AuthGuard]},
  {path: 'detailUser/:id', component: UserDetailComponent, canActivate: [AuthGuard]},
  {path: '**', redirectTo: ''},
];

@NgModule({
  declarations: [
    AppComponent, HomeComponent, RegisterComponent, LoginComponent, UserDetailComponent,
    CreateCategoryComponent, PageCategoryComponent, UpdateCategoryComponent, CreateSingerComponent,
    CreateSongComponent, PageSongComponent, DetailSongComponent,
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    HttpClientModule,
    FormsModule,
    RouterModule.forRoot(appRoutes, {scrollPositionRestoration: 'top'}),
    AngularFireModule.initializeApp(environment.firebaseConfig),
    AngularFireStorageModule,
    MatButtonModule,
    MatCardModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatPaginatorModule,
    MatSelectModule,
    NgxAudioPlayerModule,
    NavBarModule,
    FooterModule,
    UploadModule,
    UiModule,
  ],
  providers: [httpInterceptorProviders],
  bootstrap: [AppComponent]
})
export class AppModule {
}

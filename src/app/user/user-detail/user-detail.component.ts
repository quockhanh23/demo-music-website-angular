import {Component, OnInit} from '@angular/core';
import {AuthService} from '../../service/auth.service';
import {User} from '../../model/user';

@Component({
  selector: 'app-user-detail',
  templateUrl: './user-detail.component.html',
  styleUrls: ['./user-detail.component.scss']
})
export class UserDetailComponent implements OnInit {

  idUser: any;
  user?: User;

  constructor(private authService: AuthService) {
    this.idUser = localStorage.getItem('idUser');
  }

  ngOnInit(): void {
    if (this.idUser != null) {
      this.getDetailUser();
    }
  }

  getDetailUser() {
    this.authService.getDetailUser(this.idUser).subscribe(rs => {
      this.user = rs;
    });
  }
}

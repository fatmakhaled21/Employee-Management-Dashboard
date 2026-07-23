import { Component } from '@angular/core';
import { EmployessListComponent } from '../../Core/employess-list/employess-list.component';
import { AuthService } from '../../Shared/Services/Auth.service';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [ NgIf],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent {
  constructor(private AuthService: AuthService) {}
  openpopu: boolean = false;
  ActivatedRoute: any;


  LogOutUser(): void {
    this.openpopu = true;

  }
  CencleLogout() {
    this.openpopu = false;
  }

  conformLogout() {
    this.openpopu = true;
    this.AuthService.logOut();

  }
}

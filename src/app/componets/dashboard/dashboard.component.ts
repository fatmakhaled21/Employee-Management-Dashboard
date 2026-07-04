import { Component } from '@angular/core';
import { EmployessListComponent } from "../employess-list/employess-list.component";

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [EmployessListComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {

}

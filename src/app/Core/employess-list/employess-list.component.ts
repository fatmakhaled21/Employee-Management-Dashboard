import { Component, OnInit } from '@angular/core';
import { EmployeeService } from '../../Shared/Services/employee.service';
import {
  CurrencyPipe,
  DatePipe,
  LowerCasePipe,
  NgFor,
  NgStyle,
  UpperCasePipe,
  NgIf,
  NgClass,
} from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SearchPipe } from '../../Shared/Pipes/search.pipe';
import { FilterByDepartmentPipe } from '../../Shared/Pipes/filter-by-department.pipe';
import { SortSalaryPipe } from '../../Shared/Pipes/sort-salary.pipe';
import { Employee } from '../../Shared/interface/employee';
import { DashboardComponent } from '../../Layout/dashboard/dashboard.component';

@Component({
  selector: 'app-employess-list',
  standalone: true,
  imports: [
    NgFor,
    DatePipe,
    FormsModule,
    SearchPipe,
    UpperCasePipe,
    FilterByDepartmentPipe,
    LowerCasePipe,
    RouterLink,
    CurrencyPipe,
    NgClass,
    SortSalaryPipe,
    DashboardComponent,
  ],
  templateUrl: './employess-list.component.html',
  styleUrl: './employess-list.component.scss',
})
export class EmployessListComponent implements OnInit {
  constructor(private employeeservice: EmployeeService) {}

  employess: Employee[] = [];
  searchTerms: string = '';
  department: Employee[] = [];
  departmentfliter: string = '';
  salary: string = '';
  salarysort: string = '';
  isActive = true;
  sortDirection: string = 'asc';
  currentPage: number = 1;
  limit: number = 10;
  totalPages: number = 0;
  pages: number[] = [];

  ngOnInit(): void {
    this.employeeservice.getAllEmployee(this.currentPage, this.limit).subscribe({
      next: (Response: any) => {
        this.employess = Response;
        this.totalPages = Math.ceil(43 / this.limit);

        this.pages = Array(this.totalPages)
          .fill(0)
          .map((_, i) => i + 1);
      },
    });
    console.log(this.employess);
  }
  getEmployees() {
  this.employeeservice.getAllEmployee(this.currentPage, this.limit).subscribe({
    next: (response: any) => {

      this.employess = response;

    }
  });
}
changePage(page: number) {

  if (page < 1 || page > this.totalPages) return;

  this.currentPage = page;

  this.getEmployees();
}

}

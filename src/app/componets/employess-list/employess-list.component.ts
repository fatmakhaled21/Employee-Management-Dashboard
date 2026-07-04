import { Component, OnInit } from '@angular/core';
import { EmployeeService } from '../../Services/employee.service';
import { Employee } from '../../interface/employee';
import { CurrencyPipe, DatePipe, LowerCasePipe, NgFor, NgStyle, UpperCasePipe, NgIf, NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SearchPipe } from '../../Pipes/search.pipe';
import { FilterByDepartmentPipe } from '../../Pipes/filter-by-department.pipe';
import { RouterLink } from '@angular/router';
import { SortSalaryPipe } from '../../Pipes/sort-salary.pipe';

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
    SortSalaryPipe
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

  ngOnInit(): void {
    this.employeeservice.getAllEmployee().subscribe({
      next: (Response: any) => {
        this.employess = Response;
      },
    });
    console.log(this.employess);
  }

  Details() {}
}

import { Component, OnInit } from '@angular/core';
import { EmployeeService } from '../../Shared/Services/employee.service';
import { NgIf, NgForOf, NgFor, UpperCasePipe, CurrencyPipe, DatePipe } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Employee } from '../../Shared/interface/employee';

@Component({
  selector: 'app-employess-details',
  standalone: true,
  imports: [NgFor, NgIf, UpperCasePipe, CurrencyPipe, DatePipe, RouterLink],
  templateUrl: './employess-details.component.html',
  styleUrl: './employess-details.component.scss',
})
export class EmployessDetailsComponent implements OnInit {
  constructor(
    private employeeservice: EmployeeService,
    private ActivatedRoute: ActivatedRoute,
    private router: Router
  ) {}

  employessDetails: Employee = {} as Employee;

  openpopu: boolean = false;

  ngOnInit(): void {
    this.ActivatedRoute.paramMap.subscribe({
      next: (params: any) => {
        let idemployee: any = params.get('id');
        this.employeeservice.getEmployeeById(idemployee).subscribe({
          next: (Response: any) => {
            this.employessDetails = Response;
          },
        });
      },
    });
  }

  openDelete() {
    this.openpopu = true;
  }

  CencleDelete() {
    this.openpopu = false;
  }

  conformDelete() {
    this.openpopu = true;
    this.ActivatedRoute.paramMap.subscribe({
      next:(params:any)=>{
        let idemployee: any = params.get('id');
        this.employeeservice.deleteEmployeeById(idemployee).subscribe({
          next: (Response:any)=>{
            console.log(Response);
            this.router.navigate(['/employess-list']);
            this.openpopu=false;
          }
        })
      }
    })
  }

  
}

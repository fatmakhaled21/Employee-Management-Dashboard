import { Component, OnInit } from '@angular/core';
import { EmployeeService } from '../../Shared/Services/employee.service';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CurrencyPipe, DatePipe, UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-edit-employess',
  standalone: true,
  imports: [ReactiveFormsModule ,RouterLink],
  templateUrl: './edit-employess.component.html',
  styleUrl: './edit-employess.component.scss',
})
export class EditEmployessComponent implements OnInit {
  employessDetails: any;
  constructor(
    private employeeservice: EmployeeService,
    private ActivatedRoute: ActivatedRoute,
    private router: Router,
  ) {}
  EmployeeForm: FormGroup = new FormGroup({
    name: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email]),
    phone: new FormControl('', Validators.required),
    department: new FormControl('', Validators.required),
    salary: new FormControl('', Validators.required),
    hireDate: new FormControl('', Validators.required),
    image: new FormControl(''),
    isActive: new FormControl(false),
  });
idemployee!: string;
  ngOnInit(): void {
    this.ActivatedRoute.paramMap.subscribe({
      next: (params: any) => {
        this.idemployee = params.get('id');
        this.employeeservice.getEmployeeById(this.idemployee).subscribe({
          next: (Response: any) => {
            this.employessDetails = Response;
            this.EmployeeForm.patchValue({
              Response,
            name:Response.name,
            email:Response.email,
            phone:Response.phone,
            department:Response.department,
            salary:Response.salary,
            hireDate: Response.hireDate?.slice(0, 10),
            image: Response.image,
            isActive: Response.isActive
            })
          },
        });
      },
    });
  }

  updateEmployee() {
  if (this.EmployeeForm.valid) {
    this.employeeservice.Editempolyes(this.idemployee, this.EmployeeForm.value).subscribe({
      next: () => {
        this.router.navigate(['/employess-details', this.idemployee]);
      }
    });
  }
}

}

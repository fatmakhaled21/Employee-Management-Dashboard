import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { EmployeeService } from '../../Shared/Services/employee.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-add-employess',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf],
  templateUrl: './add-employess.component.html',
  styleUrl: './add-employess.component.scss',
})
export class AddEmployessComponent {
  constructor(
    private employeeservice: EmployeeService,
    private ActivatedRoute: ActivatedRoute,
    private router: Router,
  ) {}
  errorMessages: string = '';
  isLoading: boolean = false;
  EmployeeForm: FormGroup = new FormGroup({
    name: new FormControl('', [
      Validators.required,
      Validators.minLength(1),
      Validators.maxLength(20),
      Validators.pattern(/^[a-zA-Z\s]+$/),
    ]),
    email: new FormControl('', [Validators.required, Validators.email]),
    phone: new FormControl('', [
      Validators.required,
      Validators.pattern(/^01[0125][0-9]{8}$/),
    ]),
    department: new FormControl('', [Validators.required]),
    salary: new FormControl('', [
      Validators.required,
      Validators.min(0),
      Validators.pattern(/^[0-9]+$/),
    ]),
    hireDate: new FormControl('', [
      Validators.required,
      //Validators.pattern(/^\d{4}-\d{2}-\d{2}$/)
    ]),
  });

  AddEmployee(): void {
    if (this.EmployeeForm.valid == true) {
      this.isLoading = true;
      const employeeData = {
        ...this.EmployeeForm.value,
        image:
          'https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/female/512/70.jpg',
        isActive: false,
      };
      console.log(employeeData);
      this.employeeservice.addempolyes(employeeData).subscribe({
        next: (response) => {
          this.isLoading = false;

          this.router.navigate(['/employess-list']);
          console.log('success');
        },
        error: (error) => {
          this.isLoading = false;
          this.errorMessages = error.error.message;
          console.log(error);
        },
      });
    } else {
      this.EmployeeForm.markAllAsTouched();
    }
  }
}

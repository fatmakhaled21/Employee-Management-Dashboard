import { Component } from '@angular/core';
import { AuthService } from '../../Shared/Services/Auth.service';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { NgIf } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  constructor(
    private loginService: AuthService,
    private router: Router,
  ) {}
  errorMessages: string = '';
  isLoading: boolean = false;
  showCredentials: boolean = true;

  loginForm: FormGroup = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [
      Validators.required,
    ]),
  });

  handleLogin(): void {
    if (this.loginForm.valid == true) {
      this.isLoading = true;
      this.loginService.loginUser(this.loginForm.value).subscribe({
        next: (response: any) => {
          if (response.message === 'success') {
            this.isLoading = false;
            localStorage.setItem('token', response.token);
            this.router.navigate(['/employess-list']);
            console.log('Login successful');
          }
        },
        error: (error) => {
          this.isLoading = false;
          this.errorMessages = error.error.message;
          console.log(error);
        },
      });
    } else {
      console.log('Form is invalid');
      this.loginForm.markAllAsTouched();
    }
  }
}

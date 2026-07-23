import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private http: HttpClient , private Router : Router) { }

  loginUser(userData:object) {
    return this.http.post('https://ecommerce.routemisr.com/api/v1/auth/signin', userData);
  }

  logOut(): void{
  localStorage.removeItem('token');
  this.Router.navigate(['/auth/login']);

  }
}

import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  constructor(private HttpClient: HttpClient) { }

  getAllEmployee(page: number, limit: number): Observable<any>{
    return this.HttpClient.get(`https://6a4190281ff1d27becc1990f.mockapi.io/employees?page=${page}&limit=${limit}`)
  }
  getEmployeeById(id:string): Observable<any>{
    return this.HttpClient.get(`https://6a4190281ff1d27becc1990f.mockapi.io/employees/${id}`)
  }
  deleteEmployeeById(id:string): Observable<any>{
    return this.HttpClient.delete(`https://6a4190281ff1d27becc1990f.mockapi.io/employees/${id}`)
  }
  addempolyes(employeedata:object): Observable<any>{
    return this.HttpClient.post(`https://6a4190281ff1d27becc1990f.mockapi.io/employees`, employeedata)
  }
  Editempolyes(id:string , date:object): Observable<any>{
    return this.HttpClient.put(`https://6a4190281ff1d27becc1990f.mockapi.io/employees/${id}`,date )
  }
}

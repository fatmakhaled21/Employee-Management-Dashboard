import { Pipe, PipeTransform } from '@angular/core';
import { Employee } from '../interface/employee';

@Pipe({
  name: 'search',
  standalone: true
})
export class SearchPipe implements PipeTransform {

  transform(Employess:Employee[],term:string): Employee[] {
    return Employess.filter((Employee)=>Employee.name.toUpperCase().includes(term.toUpperCase()))
  }

}

import { Pipe, PipeTransform } from '@angular/core';
import { Employee } from '../interface/employee';

@Pipe({
  name: 'sortSalary',
  standalone: true
})
export class SortSalaryPipe implements PipeTransform {

transform(items: any[], field: string, direction: string = 'ascending') {

  if(!items || !field) return items;

  if(direction == 'ascending'){
    return [...items].sort((a,b) => Number(a[field]) - Number(b[field]));
  }else {
    return[...items].sort((a,b) => Number(b[field] - Number(a[field])));
  }

}

}

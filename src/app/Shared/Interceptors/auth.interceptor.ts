import { HttpInterceptorFn } from '@angular/common/http';
import { HttpResponse } from '@angular/common/http';
import { tap } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('token');

  let clonedReq = req;

  if (token) {
    clonedReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  console.log('Request URL:', clonedReq.url);

  return next(clonedReq).pipe(
    tap((event) => {
      if (event instanceof HttpResponse) {
        console.log('Response Status:', event.status);
      }
    }),
  );
};

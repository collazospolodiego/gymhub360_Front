import { inject } from '@angular/core';
import { type HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { MatSnackBar } from '@angular/material/snack-bar';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const snackBar = inject(MatSnackBar);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      let message = 'Ha ocurrido un error inesperado';

      if (error.status === 0) {
        message = 'Sin conexión al servidor. Verifica tu conexión a internet.';
      } else if (error.status >= 400 && error.status < 500) {
        message = error.error?.message ?? 'Error en la solicitud';
      } else if (error.status >= 500) {
        message = 'Error interno del servidor. Intenta más tarde.';
      }

      if (error.status !== 401) {
        snackBar.open(message, 'Cerrar', {
          duration: 5000,
          panelClass: ['snack--error'],
          horizontalPosition: 'right',
          verticalPosition: 'top',
        });
      }

      return throwError(() => error);
    })
  );
};

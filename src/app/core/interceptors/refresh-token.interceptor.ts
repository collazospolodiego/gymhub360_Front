import { inject } from '@angular/core';
import {
  type HttpInterceptorFn, HttpRequest, HttpHandlerFn,
  HttpErrorResponse, HttpStatusCode
} from '@angular/common/http';
import { throwError, BehaviorSubject, type Observable } from 'rxjs';
import { catchError, switchMap, filter, take } from 'rxjs/operators';

import { TokenService } from '../auth/token.service';
import { AuthService } from '../auth/auth.service';

let isRefreshing = false;
const refreshSubject = new BehaviorSubject<string | null>(null);

export const refreshTokenInterceptor: HttpInterceptorFn = (
  req: HttpRequest<unknown>,
  next: HttpHandlerFn
) => {
  const tokenService = inject(TokenService);
  const authService  = inject(AuthService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status !== HttpStatusCode.Unauthorized || req.url.includes('/auth/')) {
        return throwError(() => error);
      }

      if (!isRefreshing) {
        isRefreshing = true;
        refreshSubject.next(null);

        return authService.refreshToken().pipe(
          switchMap(response => {
            isRefreshing = false;
            refreshSubject.next(response.accessToken);
            return next(addToken(req, response.accessToken));
          }),
          catchError(err => {
            isRefreshing = false;
            authService.logout();
            return throwError(() => err);
          })
        );
      }

      return refreshSubject.pipe(
        filter(token => token !== null),
        take(1),
        switchMap(token => next(addToken(req, token!)))
      );
    })
  );
};

function addToken(req: HttpRequest<unknown>, token: string): HttpRequest<unknown> {
  return req.clone({ setHeaders: { Authorization: `Bearer ${token}` } });
}

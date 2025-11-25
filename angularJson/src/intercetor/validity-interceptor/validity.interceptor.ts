import { HttpInterceptorFn, HttpRequest, HttpHandlerFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { LoginService } from '../../Service/login/login.service';
import { Router } from '@angular/router';

export const validityInterceptor: HttpInterceptorFn = (req: HttpRequest<any>, next: HttpHandlerFn) => {
  const loginService = inject(LoginService);
  const router = inject(Router);
  const token = loginService.getToken();
  const payload = loginService.getTokenPayload();

  if (!payload || !payload.exp) {
    return next(req);
  }
  // creation d'une date d'expiration à partir du payload
  // const expirationDate = new Date(payload.exp * 1000);
  // recuperation de la date actuelle
  // const currentDate = new Date();
  // if (expirationDate < currentDate) { loginService.logout(); return next(req); } // Token expiré → pas d'auth

  // appel de la méthode isLoggedIn pour vérifier si l'utilisateur est connecté
  if (!loginService.isLoggedIn()) {
    loginService.logout();
    router.navigate(['']);
    return next(req); // Token expiré → pas d'auth
  }

  if (token) {
    const clonedRequest = req.clone({
      // definition du headers de la requête
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
    // renvoie la requête clonée avec le token
    // pour les requêtes qui nécessitent une authentification
    return next(clonedRequest);
  }

  return next(req); // Token absent → requête sans Auth
};

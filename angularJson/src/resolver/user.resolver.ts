import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { User } from '../Models/user.model';
import { UserService } from '../Service/user/user.service';

// Resolver pour récupérer les données d'un utilisateur à partir de l'ID dans l'URL
export const userDataResolver: ResolveFn<User | null> = (route, state) => {

  const userService = inject(UserService);
  const userId = route.paramMap.get('id');
  
  if (!userId) {
    // Si aucun ID n'est fourni, on retourne un observable de null
    return of(null);
  }
  
  // On tente de récupérer l'utilisateur, en gérant les erreurs
  // par defaut on renvoie l'utilisateur avec un observable
  // si l'utilisateur n'est pas trouvé, on retourne un observable de null
  // pour éviter de bloquer la navigation
  return userService.getUserById(userId).pipe(
    catchError(error => {
      console.error('Erreur lors de la récupération de l\'utilisateur', error);
      return of(null); // On retourne null en cas d'erreur pour éviter de bloquer la navigation
    })
  );
};

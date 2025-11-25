import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { User } from '../../Models/user.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private apiUrl = 'http://localhost:3000/users';

  constructor(private http: HttpClient) { }

  // Lire tous les utilisateurs
  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl);
  }

  // Lire un utilisateur par ID
  getUserById(id: string): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/${id}`);
  }

  // Ajouter un utilisateur
addUser(newUser: User): Observable<User> {
  newUser.id = Math.random().toString(36).substring(2, 15); // Générer un ID aléatoire
  // Générer la date d'expiration du token (1 heure pour le test)
  // Obtenir le timestamp actuel en secondes en milisecondes
  // On divise par 1000 pour obtenir le timestamp en secondes
  const now = Math.floor(Date.now() / 1000);
  // Calculer la date d'expiration du token : on ajoute 3600 secondes (soit 1 heure) au timestamp actuel
  const exp = now + 3600; // 1h plus tard

  // Créer le payload du token
  // Le payload contient l'ID de l'utilisateur et la date d'expiration
  // Le payload est un objet qui contient des informations utiles sur l'utilisateur
  const payload = {
    id: newUser.id,
    exp: exp
  };

  // Encode payload en base64 comme faux token
  const token = btoa(JSON.stringify(payload));

  const userWithToken = {
    ...newUser,// Utiliser l'opérateur de décomposition pour ajouter les propriétés de newUser
    token: token
  };

  // Envoyer la requête POST avec l'utilisateur et le token
  return this.http.post<User>(this.apiUrl, userWithToken);
}

  // Mettre à jour un utilisateur
  updateUser(id: string, updatedUser: User): Observable<User> {
    return this.http.put<User>(`${this.apiUrl}/${id}`, updatedUser);
  }

  // Supprimer un utilisateur
  deleteUser(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  
}

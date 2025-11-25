import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { User } from '../../Models/user.model';

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  // URL de l'API pour récupérer les utilisateurs
  private apiUrl = 'http://localhost:3000/users';

  constructor(
    private http: HttpClient
  ) {}

  /**
   * Tente de connecter un utilisateur avec l'email et le mot de passe fournis.
   * Si les identifiants sont corrects, génère un token (base64 du payload) et le stocke dans le localStorage.
   */
  login(email: string, password: string) {
    this.http.get<User[]>(this.apiUrl).subscribe({
      next: (users) => {
        // Recherche de l'utilisateur correspondant aux identifiants
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
          // Génération de la date d'expiration du token (30 secondes pour le test)
          const now = Math.floor(Date.now() / 1000);
          const exp = now + 3600; // 1h = 3600 secondes

          // Création du payload du token ( Le payload est la partie utile d'un message ou d'une donnée envoyée dans une communication. )
          const payload = {
            id: user.id,
            exp: exp
          };

          // Encodage du payload en base64 pour simuler un token
          const token = btoa(JSON.stringify(payload));
          // Stockage du token et de l'id utilisateur dans le localStorage
          localStorage.setItem('accessToken', token);
          localStorage.setItem('id', user.id);
        } else {
          // Affichage d'une erreur si les identifiants sont incorrects
          console.error('Identifiants incorrects');
        }
      },
      error: () => {
        // Gestion d'une erreur de connexion à l'API
        console.error('Erreur de connexion au serveur');
      }
    });
  }

  /**
   * Déconnecte l'utilisateur en supprimant le token et l'id du localStorage.
   */
  logout(): void {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('id');
  }


  /**
   * Récupère le token stocké dans le localStorage.
   * retourne Le token ou null s'il n'existe pas
   */
  getToken(): string | null {
    return localStorage.getItem('accessToken');
  }

  /**
   * Décode le token stocké et retourne le payload sous forme d'objet.
   * @returns Le payload du token ou null en cas d'erreur
   */
  getTokenPayload(): any | null {
    const token = this.getToken();
    if (!token) return null;

    try {
      // Décodage du token base64 puis parsing JSON
      const payloadJson = atob(token);
      return JSON.parse(payloadJson);
    } catch (error) {
      console.error('Erreur lors du décodage du token', error);
      return null;
    }
  }

  /**
   * Vérifie si l'utilisateur est connecté (token valide et non expiré).
   * 
   */
  isLoggedIn(): boolean {
    const payload = this.getTokenPayload();
    if (!payload || !payload.exp) return false;

    // Vérifie que la date d'expiration du token n'est pas dépassée
    const now = Math.floor(Date.now() / 1000);
    return payload.exp > now;
  }
}

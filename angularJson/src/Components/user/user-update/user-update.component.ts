import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { User } from '../../../Models/user.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../../Service/user/user.service';
import { LoginService } from '../../../Service/login/login.service';

@Component({
  selector: 'app-user-update',
  imports: [
    CommonModule, 
    FormsModule
  ],
  templateUrl: './user-update.component.html',
  styleUrl: './user-update.component.css'
})
export class UserUpdateComponent implements OnInit {
  user: User = {
    id: '',
    username: '',
    email: '',
    password: '',
    role: ''
  };
  successMessage = '';

  constructor(
    private route: ActivatedRoute,
    private userService: UserService,
    private router: Router,
    private loginService : LoginService
  ) {}

  ngOnInit(): void {
    const id = localStorage.getItem('id');
    if (id) {
      // this.userService.getUserById(id).subscribe({
      //   next: (data) => this.user = data,
      //   error: () => this.errorMessage = 'Erreur lors du chargement de l\'utilisateur'
      // });
      // utilisation du resolver pour récupérer l'utilisateur
      this.user = this.route.snapshot.data['user'];
    }
  }

  onUpdate(): void {
    this.userService.updateUser(this.user.id, this.user).subscribe({
      next: () => {
        this.successMessage = 'Utilisateur mis à jour avec succès';
        setTimeout(() => {
          this.router.navigate(['/']);
        },1000)
      }
    });
  }

  onCancel(): void {
    this.router.navigate(['']);
  }
}

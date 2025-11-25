import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { User } from '../../../Models/user.model';
import { CommonModule } from '@angular/common';
import { UserService } from '../../../Service/user/user.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-user-details',
  imports: [
    CommonModule
  ],
  templateUrl: './user-details.component.html',
  styleUrl: './user-details.component.css'
})
export class UserDetailsComponent implements OnInit {
  user?: User;
  errorMessage = '';
  mySubscription!: Subscription;

  constructor(
    private route: ActivatedRoute,
    private userService: UserService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id : string  | null = localStorage.getItem('id')
    if (id) {
      this.mySubscription = this.userService.getUserById(id).subscribe({
        next: (data) => {
          this.user = data
        },
        error: () => {
          this.errorMessage = 'Erreur lors du chargement de l\'utilisateur'
          this.router.navigate(['']);
          
        }
      });
    }
  }

  ngOnDestroy(): void {
    if (this.mySubscription) {
      this.mySubscription.unsubscribe();
      this.user = undefined; // Clear user data to prevent memory leaks
      this.errorMessage = ''; // Clear error message
    }
  }

  onBack(): void {
    this.router.navigate(['']);
  }
  
  update(){
    this.router.navigate(['user-update']);
  }
}

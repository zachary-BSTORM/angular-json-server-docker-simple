import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';
import { Router } from '@angular/router';
import { User } from '../../../Models/user.model';
import { UserService } from '../../../Service/user/user.service';

@Component({
  selector: 'app-user-add',
  imports: [
    ReactiveFormsModule,
    NgIf
  ],
  templateUrl: './user-add.component.html',
  styleUrl: './user-add.component.css'
})
export class UserAddComponent {
  userForm: FormGroup;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private router: Router
  ) {
    this.userForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      email:    ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  onSubmit(): void {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }

    const newUser: User = {
      id: '',  // JSON Server générera l’ID automatiquement
      username: this.userForm.value.username,
      email:    this.userForm.value.email,
      password: this.userForm.value.password,
      role:     'user'
    };

    this.userService.addUser(newUser).subscribe({
      next: () => this.router.navigate(['/users'])
    });
  }

  onCancel(): void {
    this.router.navigate(['/users']);
  }
}

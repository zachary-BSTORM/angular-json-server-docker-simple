import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [
    RouterLink
  ],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
id : number = 0;

constructor(

) {
  const id = localStorage.getItem('id');
  if (id) {
    this.id = parseInt(id);
  }
 }
}

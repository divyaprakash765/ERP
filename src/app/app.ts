import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Users } from './services/users';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, NgIf],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  
    isLoggedIn = true;
    constructor(public userService:Users) {}
  ngOnInit(){
    this.isLoggedIn = this.userService.isLoggedIn();
  }

  handleLogOut(){
    this.userService.logout();
    alert("Logged out Successfully");
  }
}
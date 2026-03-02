import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Users } from '../../../services/users';
import { Router, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule,RouterOutlet,NgIf],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  isLoggedIn:boolean = true;

  constructor(private userService:Users, private router:Router) {}
  
  loginHandler(form: NgForm) {
  if (form.invalid) return;

  this.userService.login(form.value).subscribe({
    next: (res) => {
      console.log("Login success:", res.user.username);
      this.userService.username.set(res.user.username);
      alert(res.message);
      this.userService.saveToken(res.token,res.user.username);
      this.router.navigate(["/profile"]);
    }, 
    error: (err) => {
      console.error("Login failed:", err.error);
      alert(err.error.error);
    }
  });
}
}

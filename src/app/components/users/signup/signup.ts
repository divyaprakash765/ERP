import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Users } from '../../../services/users';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [FormsModule, NgIf],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup {

  constructor(private userService:Users){}

  signupHandler(form: NgForm) {
  if (form.invalid) return;

  this.userService.signUp(form.value).subscribe({
    next: () => {
      alert("User registered successfully");
      form.reset();
    },
    error: (err) => {
      alert(err.error.error);
    }
  });
}
}

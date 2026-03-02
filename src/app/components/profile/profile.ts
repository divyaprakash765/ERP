import { Component } from '@angular/core';
import { Users } from '../../services/users';

@Component({
  selector: 'app-profile',
  imports: [],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
     constructor(public userService: Users) {}
    username = "";
      ngOnInit() {
    this.username = localStorage.getItem('username') ?? "";
  }
}

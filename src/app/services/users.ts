import { Injectable, signal } from '@angular/core';
import { User } from '../instances/user';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Users {
  constructor(private http: HttpClient) {}
  url = 'http://localhost:3000/api/v1/users';
  isLoggedIn = signal(false);
  username = signal("");
  setLoggedIn() {
    this.isLoggedIn.update((value) => !value);
  }

  signUp(user: User) {
    return this.http.post<User>(this.url + '/signup', user);
  }

  login(data: any) {
    return this.http.post<any>(this.url + '/login', data);
  }

  saveToken(token: string, username: string) {
    localStorage.setItem('token', token);
    localStorage.setItem('username', username);
  }

  getToken() {
    return localStorage.getItem('token');
  }
  checkAuth() {
  return !!this.getToken();
  }

  logout() {
    localStorage.removeItem('token');
    this.isLoggedIn.set(false);
  }
}

import { Injectable } from '@angular/core';
import { User } from '../models/avia.models';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private isAuthenticated = false;

  login(user: User): void {
    this.isAuthenticated = true;
    window.localStorage.setItem('user', JSON.stringify(user));
  }

  logout(): void {
    this.isAuthenticated = false;
    window.localStorage.removeItem('user');
  }

  isLoggedIn(): boolean {
    return this.isAuthenticated || !!window.localStorage.getItem('user');
  }

  getCurrentUser(): User | null {
    const data = window.localStorage.getItem('user');
    return data ? JSON.parse(data) : null;
  }

  isAdmin(): boolean {
    const user = this.getCurrentUser();
    return user?.role === 'admin';
  }
}

// header.ts
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../../shared/services/auth';
import { User } from '../../../../shared/models/avia.models';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.html'
})
export class Header implements OnInit {
  date: Date = new Date();
  user: User | null = null;

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    this.user = this.authService.getCurrentUser();
  }

  onLogout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}

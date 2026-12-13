// sidebar.ts
import { Component } from '@angular/core';
import { AuthService } from '../../../../shared/services/auth';

@Component({
  selector: 'app-sidebar',
  standalone: false,
  templateUrl: './sidebar.html'
})
export class Sidebar {
  constructor(public authService: AuthService) {}
}

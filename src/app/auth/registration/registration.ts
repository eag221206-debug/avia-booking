// registration.ts
import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Observable, map } from 'rxjs';
import { UsersService } from '../../shared/services/users';
import { User } from '../../shared/models/avia.models';
import { UserRole } from '../../shared/types/avia.types';

@Component({
  selector: 'app-registration',
  standalone: false,
  templateUrl: './registration.html'
})
export class Registration implements OnInit {
  form!: FormGroup;

  constructor(private usersService: UsersService, private router: Router) {}

  ngOnInit(): void {
    this.form = new FormGroup({
      email: new FormControl(null, [Validators.required, Validators.email], [this.forbiddenEmails.bind(this)]),
      password: new FormControl(null, [Validators.required, Validators.minLength(6)]),
      name: new FormControl(null, [Validators.required]),
      agree: new FormControl(false, [Validators.requiredTrue])
    });
  }

  // Асинхронный валидатор (Лаба №6_1)
  forbiddenEmails(control: AbstractControl): Observable<ValidationErrors | null> {
    return this.usersService.getUserByEmail(control.value).pipe(
      map((user: User | undefined) => (user ? { forbiddenEmail: true } : null))
    );
  }

  onSubmit(): void {
    const { email, password, name } = this.form.value;
    const newUser = new User(email, password, name, UserRole.User);

    this.usersService.createNewUser(newUser).subscribe(() => {
      this.router.navigate(['/login'], {
        queryParams: { nowCanLogin: true }
      });
    });
  }
}

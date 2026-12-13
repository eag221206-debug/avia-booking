import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { UsersService } from '../../shared/services/users';
import { AuthService } from '../../shared/services/auth';
import { Message, User } from '../../shared/models/avia.models';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html'
})
export class Login implements OnInit {
  form!: FormGroup;
  message: Message = new Message('danger', '');

  constructor(
    private usersService: UsersService,
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe((params: Params) => {
      if (params['nowCanLogin']) {
        this.showMessage('Теперь вы можете войти в систему', 'success');
      }
    });

    this.form = new FormGroup({
      email: new FormControl(null, [Validators.required, Validators.email]),
      password: new FormControl(null, [Validators.required, Validators.minLength(6)])
    });
  }

  private showMessage(text: string, type: string = 'danger'): void {
    this.message = new Message(type, text);
    this.cdr.detectChanges();
    window.setTimeout(() => {
      this.message = new Message('danger', '');
      this.cdr.detectChanges();
    }, 5000);
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    const formData = this.form.value;

    this.usersService.getUserByEmail(formData.email).subscribe({
      next: (user: User | undefined) => {
        if (!user) {
          this.showMessage('Пользователь с таким email не найден');
          return;
        }
        if (String(user.password) !== String(formData.password)) {
          this.showMessage('Ошибка: введён неверный пароль!');
          return;
        }
        this.authService.login(user);
        this.router.navigate(['/system', 'flights']);
      },
      error: () => this.showMessage('Ошибка соединения с сервером (проверьте json-server)')
    });
  }
}

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthRoutingModule } from './auth-routing-module';
import { Auth } from './auth';
import { Login } from './login/login';
import { Registration } from './registration/registration';
import { SharedModule } from '../shared/shared-module';

@NgModule({
  declarations: [Auth, Login, Registration],
  imports: [CommonModule, AuthRoutingModule, SharedModule]
})
export class AuthModule {}

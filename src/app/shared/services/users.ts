import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { User } from '../models/avia.models';

@Injectable({
  providedIn: 'root'
})
export class UsersService {
  private apiUrl = '/api/users';

  constructor(private http: HttpClient) {}

  getUserByEmail(email: string): Observable<User | undefined> {
    return this.http.get<User[]>(`${this.apiUrl}?email=${email}`).pipe(
      map((users: User[]) => (users[0] ? users[0] : undefined))
    );
  }

  createNewUser(user: User): Observable<User> {
    return this.http.post<User>(this.apiUrl, user);
  }
}

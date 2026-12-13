import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IBooking } from '../models/avia.models';

@Injectable({
  providedIn: 'root'
})
export class BookingsService {
  private apiUrl = '/api/bookings';

  constructor(private http: HttpClient) {}

  getBookingsByUser(userId: number): Observable<IBooking[]> {
    return this.http.get<IBooking[]>(`${this.apiUrl}?userId=${userId}`);
  }

  getAllBookings(): Observable<IBooking[]> {
    return this.http.get<IBooking[]>(this.apiUrl);
  }

  createBooking(booking: IBooking): Observable<IBooking> {
    return this.http.post<IBooking>(this.apiUrl, booking);
  }

  updateBooking(booking: IBooking): Observable<IBooking> {
    return this.http.put<IBooking>(`${this.apiUrl}/${booking.id}`, booking);
  }

  deleteBooking(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}

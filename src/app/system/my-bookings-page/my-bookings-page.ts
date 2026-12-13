import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { BookingsService } from '../../shared/services/bookings';
import { AuthService } from '../../shared/services/auth';
import { IBooking } from '../../shared/models/avia.models';

@Component({
  selector: 'app-my-bookings-page',
  standalone: false,
  templateUrl: './my-bookings-page.html'
})
export class MyBookingsPage implements OnInit {
  bookings: IBooking[] = [];
  editingBooking: IBooking | null = null;
  message = '';

  constructor(
    private bookingsService: BookingsService,
    private authService: AuthService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadBookings();
  }

  loadBookings(): void {
    const user = this.authService.getCurrentUser();
    if (!user?.id) return;
    this.bookingsService.getBookingsByUser(user.id as any).subscribe((data) => {
      this.bookings = data;
      this.cdr.detectChanges();
    });
  }

  startEdit(booking: IBooking): void {
    this.editingBooking = { ...booking };
  }

  saveEdit(): void {
    if (!this.editingBooking) return;
    this.bookingsService.updateBooking(this.editingBooking).subscribe(() => {
      this.message = 'Данные пассажира обновлены!';
      this.editingBooking = null;
      this.loadBookings();
    });
  }

  cancelBooking(id: number | string | undefined): void {
    if (!id) return;
    this.bookingsService.deleteBooking(id as any).subscribe(() => {
      this.message = 'Бронирование отменено.';
      this.loadBookings();
    });
  }
}

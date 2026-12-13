import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { FlightsService } from '../../shared/services/flights';
import { BookingsService } from '../../shared/services/bookings';
import { AuthService } from '../../shared/services/auth';
import { IBooking, IFlight, PromoTicket } from '../../shared/models/avia.models';
import { SeatClass, sortByField } from '../../shared/types/avia.types';
import { calculateTotalPrice, getAverageFlightPrice } from '../../shared/utils/price-calculator';

@Component({
  selector: 'app-flights-page',
  standalone: false,
  templateUrl: './flights-page.html'
})
export class FlightsPage implements OnInit {
  flights: IFlight[] = [];
  filteredFlights: IFlight[] = [];

  // Базовые фильтры и сортировка
  searchFrom = '';
  searchTo = '';
  searchDate = '';
  sortAsc = true;
  averagePrice = 0;

  // Параметры оформления билета
  selectedFlight: IFlight | null = null;
  tripType: 'one-way' | 'round-trip' = 'one-way';
  returnDate = '';
  selectedSeatClass: string = SeatClass.Economy;
  hasBaggage = false;
  promoCode = '';
  seatClasses = Object.values(SeatClass);

  statusMessage = '';
  errorMessage = '';

  constructor(
    private flightsService: FlightsService,
    private bookingsService: BookingsService,
    private authService: AuthService,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadFlights();
  }

  loadFlights(): void {
    this.flightsService.getAllFlights().subscribe({
      next: (data) => {
        this.flights = data;
        this.applyFilters();

        const buyId = this.route.snapshot.queryParams['buyId'];
        if (buyId) {
          const found = data.find((f) => String(f.id) === String(buyId));
          if (found) {
            this.selectFlight(found);
          }
        }
        this.cdr.detectChanges();
      },
      error: () => {
        this.errorMessage = 'Ошибка загрузки рейсов. Проверьте, запущен ли json-server.';
        this.cdr.detectChanges();
      }
    });
  }

  applyFilters(): void {
    const result = this.flights.filter((f) => {
      const matchFrom = f.from.toLowerCase().includes(this.searchFrom.trim().toLowerCase());
      const matchTo = f.to.toLowerCase().includes(this.searchTo.trim().toLowerCase());
      const matchDate = this.searchDate ? f.date === this.searchDate : true;
      return matchFrom && matchTo && matchDate;
    });

    this.filteredFlights = sortByField(result, 'price', this.sortAsc);
    this.averagePrice = getAverageFlightPrice(result.map((f) => f.price));
  }

  toggleSort(): void {
    this.sortAsc = !this.sortAsc;
    this.applyFilters();
  }

  resetFilters(): void {
    this.searchFrom = '';
    this.searchTo = '';
    this.searchDate = '';
    this.sortAsc = true;
    this.applyFilters();
  }

  selectFlight(flight: IFlight): void {
    this.selectedFlight = flight;
    this.tripType = 'one-way';
    this.returnDate = '';
    this.selectedSeatClass = SeatClass.Economy;
    this.statusMessage = '';
    this.errorMessage = '';
    this.cdr.detectChanges();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  getFinalPrice(): number {
    if (!this.selectedFlight) return 0;
    let base = this.selectedFlight.price;

    // Бизнес-класс увеличивает базовый тариф в 1.8 раза
    if (this.selectedSeatClass === SeatClass.Business) {
      base = Math.round(base * 1.8);
    }

    // Перелёт туда и обратно удваивает тариф
    if (this.tripType === 'round-trip') {
      base = base * 2;
    }

    // Промокод NGTU10 даёт скидку 10%
    if (this.promoCode.trim().toUpperCase() === 'NGTU10') {
      const promo = new PromoTicket(this.selectedFlight.flightNumber, base);
      base = promo.applyDiscount(10);
    }

    return calculateTotalPrice(base, this.hasBaggage, 1);
  }

  onBookSubmit(form: NgForm): void {
    if (!this.selectedFlight || form.invalid) return;
    if (this.tripType === 'round-trip' && !this.returnDate) {
      this.errorMessage = 'Пожалуйста, укажите дату обратного вылета!';
      return;
    }

    const currentUser = this.authService.getCurrentUser();
    if (!currentUser || !currentUser.id) return;

    const newBooking: IBooking = {
      userId: currentUser.id,
      flightId: this.selectedFlight.id!,
      passengerName: form.value.passengerName,
      passport: form.value.passport,
      seatClass: this.selectedSeatClass,
      tripType: this.tripType === 'round-trip' ? 'Туда и обратно' : 'В одну сторону',
      returnDate: this.tripType === 'round-trip' ? this.returnDate : undefined,
      totalPrice: this.getFinalPrice(),
      status: 'Подтвержден'
    };

    this.bookingsService.createBooking(newBooking).subscribe({
      next: () => {
        this.statusMessage = `Билет на рейс ${this.selectedFlight?.flightNumber} (${this.selectedSeatClass}) успешно забронирован!`;
        this.errorMessage = '';
        this.selectedFlight = null;
        this.selectedSeatClass = SeatClass.Economy;
        form.resetForm();
        this.cdr.detectChanges();
      },
      error: () => {
        this.errorMessage = 'Ошибка сервера при оформлении бронирования.';
        this.cdr.detectChanges();
      }
    });
  }
}
